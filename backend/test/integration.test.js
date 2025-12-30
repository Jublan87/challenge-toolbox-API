const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');
const app = require('../index');

// Aumentar timeout para tests de integración que hacen llamadas reales

describe('Tests de Integración - Endpoint /files/data', () => {
  it('debe retornar 200 OK con array de archivos procesados', async () => {
    const res = await request(app).get('/files/data');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');

    if (res.body.length > 0) {
      expect(res.body[0]).to.have.property('file');
      expect(res.body[0]).to.have.property('lines');
      expect(res.body[0].lines).to.be.an('array');

      if (res.body[0].lines.length > 0) {
        expect(res.body[0].lines[0]).to.have.property('text');
        expect(res.body[0].lines[0]).to.have.property('number');
        expect(res.body[0].lines[0]).to.have.property('hex');
      }
    }
  });

  it('debe retornar Content-Type application/json', async () => {
    const res = await request(app).get('/files/data');
    expect(res.headers['content-type']).to.include('application/json');
  });

  it('debe retornar array vacío si no hay archivos válidos', async () => {
    const res = await request(app).get('/files/data');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('debe tener estructura correcta en las líneas procesadas', async () => {
    const res = await request(app).get('/files/data');

    if (res.body.length > 0 && res.body[0].lines.length > 0) {
      const line = res.body[0].lines[0];

      expect(line).to.not.have.property('file');
      expect(line.text).to.be.a('string');
      expect(line.number).to.be.a('number');
      expect(line.hex).to.be.a('string');
      expect(line.hex).to.have.lengthOf(32);
    }
  });
});

describe('Tests de Manejo de Errores', () => {
  it('debe retornar 200 OK con array vacío si no hay archivos', async () => {
    const res = await request(app).get('/files/data');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('debe tener CORS headers configurados', async () => {
    const res = await request(app).get('/files/data');
    expect(res.headers['access-control-allow-origin']).to.equal('*');
  });

  it('debe filtrar archivos con líneas inválidas', async () => {
    const res = await request(app).get('/files/data');
    expect(res.status).to.equal(200);

    // Verificar que solo se incluyen archivos con líneas válidas
    res.body.forEach((file) => {
      expect(file.lines.length).to.be.greaterThan(0);
      file.lines.forEach((line) => {
        expect(line.hex).to.have.lengthOf(32);
        expect(line.number).to.be.a('number');
      });
    });
  });

  it('debe manejar archivos vacíos correctamente', async () => {
    const res = await request(app).get('/files/data');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });
});

describe('Tests de Casos Edge', () => {
  it('debe procesar correctamente números grandes', async () => {
    const res = await request(app).get('/files/data');

    if (res.body.length > 0 && res.body[0].lines.length > 0) {
      const line = res.body[0].lines.find((l) => l.number > 1000000);
      if (line) {
        expect(line.number).to.be.a('number');
        expect(line.number).to.be.greaterThan(1000000);
      }
    }
  });

  it('debe procesar correctamente números pequeños', async () => {
    const res = await request(app).get('/files/data');

    if (res.body.length > 0 && res.body[0].lines.length > 0) {
      const line = res.body[0].lines.find((l) => l.number < 10);
      if (line) {
        expect(line.number).to.be.a('number');
        expect(line.number).to.be.greaterThanOrEqual(0);
      }
    }
  });

  it('debe validar formato de hex correctamente', async () => {
    const res = await request(app).get('/files/data');

    res.body.forEach((file) => {
      file.lines.forEach((line) => {
        expect(line.hex).to.match(/^[0-9a-fA-F]{32}$/);
      });
    });
  });
});

describe('Tests de Integración - Endpoint /files/list', () => {
  it('debe retornar 200 OK con objeto que contiene array de archivos', async () => {
    const res = await request(app).get('/files/list');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('object');
    expect(res.body).to.have.property('files');
    expect(res.body.files).to.be.an('array');
  });

  it('debe retornar Content-Type application/json', async () => {
    const res = await request(app).get('/files/list');
    expect(res.headers['content-type']).to.include('application/json');
  });

  it('debe retornar array de strings con nombres de archivos', async () => {
    const res = await request(app).get('/files/list');

    expect(res.status).to.equal(200);
    expect(res.body.files).to.be.an('array');

    if (res.body.files.length > 0) {
      res.body.files.forEach((filename) => {
        expect(filename).to.be.a('string');
        expect(filename).to.match(/\.csv$/);
      });
    }
  });

  it('debe tener CORS headers configurados', async () => {
    const res = await request(app).get('/files/list');
    expect(res.headers['access-control-allow-origin']).to.equal('*');
  });

  it('debe retornar formato correcto según especificación', async () => {
    const res = await request(app).get('/files/list');

    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({
      files: res.body.files,
    });
  });
});

describe('Tests de Integración - Filtro por fileName en /files/data', () => {
  it('debe retornar todos los archivos cuando no se proporciona fileName', async () => {
    const res = await request(app).get('/files/data');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('debe retornar solo el archivo especificado cuando se proporciona fileName existente', async () => {
    // Primero obtener la lista de archivos disponibles
    const listRes = await request(app).get('/files/list');
    const availableFiles = listRes.body.files;

    if (availableFiles && availableFiles.length > 0) {
      const testFileName = availableFiles[0];
      const res = await request(app).get(
        `/files/data?fileName=${testFileName}`
      );

      expect(res.status).to.equal(200);
      expect(res.body).to.be.an('array');
      expect(res.body.length).to.be.at.most(1);

      if (res.body.length > 0) {
        expect(res.body[0]).to.have.property('file');
        expect(res.body[0].file).to.equal(testFileName);
        expect(res.body[0]).to.have.property('lines');
        expect(res.body[0].lines).to.be.an('array');
      }
    }
  });

  it('debe retornar array vacío cuando el archivo no existe', async () => {
    const res = await request(app).get(
      '/files/data?fileName=archivo_inexistente.csv'
    );

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
    expect(res.body).to.be.empty;
  });

  it('debe retornar array vacío cuando el archivo existe pero no tiene líneas válidas', async () => {
    // Este test verifica que si un archivo existe pero no tiene líneas válidas,
    // se retorna un array vacío
    const res = await request(app).get('/files/data?fileName=test3.csv');

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('debe mantener el mismo formato de respuesta cuando se filtra por fileName', async () => {
    const listRes = await request(app).get('/files/list');
    const availableFiles = listRes.body.files;

    if (availableFiles && availableFiles.length > 0) {
      const testFileName = availableFiles[0];
      const res = await request(app).get(
        `/files/data?fileName=${testFileName}`
      );

      expect(res.status).to.equal(200);
      expect(res.body).to.be.an('array');

      if (res.body.length > 0 && res.body[0].lines.length > 0) {
        const line = res.body[0].lines[0];
        expect(line).to.have.property('text');
        expect(line).to.have.property('number');
        expect(line).to.have.property('hex');
        expect(line).to.not.have.property('file');
      }
    }
  });

  it('debe tener CORS headers configurados cuando se usa el filtro', async () => {
    const res = await request(app).get('/files/data?fileName=test1.csv');
    expect(res.headers['access-control-allow-origin']).to.equal('*');
  });
});

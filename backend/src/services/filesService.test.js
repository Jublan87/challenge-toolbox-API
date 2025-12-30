/* eslint-env mocha */
/* eslint-disable no-unused-expressions */
const chai = require('chai');
const expect = chai.expect;
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
chai.use(sinonChai);

describe('Tests de FilesService', () => {
  let getFilesListStub;
  let getFileContentStub;
  let processCsvFileStub;
  let filesService;
  let externalApiService;
  let csvParser;

  beforeEach(() => {
    // Limpiar cache antes de crear stubs
    delete require.cache[require.resolve('./filesService')];
    delete require.cache[require.resolve('./externalApiService')];
    delete require.cache[require.resolve('../utils/csvParser')];

    // Importar módulos primero
    externalApiService = require('./externalApiService');
    csvParser = require('../utils/csvParser');

    // Crear stubs después de importar
    getFilesListStub = sinon.stub(externalApiService, 'getFilesList');
    getFileContentStub = sinon.stub(externalApiService, 'getFileContent');
    processCsvFileStub = sinon.stub(csvParser, 'processCsvFile');

    // Importar el servicio después de crear los stubs
    filesService = require('./filesService');
  });

  afterEach(() => {
    sinon.restore();
    // Limpiar cache después de cada test
    delete require.cache[require.resolve('./filesService')];
  });

  describe('processAllFiles', () => {
    it('debe procesar todos los archivos correctamente', async () => {
      const mockFiles = ['file1.csv', 'file2.csv'];
      const mockContent1 =
        'file,text,number,hex\nfile1.csv,Test1,123,70ad29aacf0b690b0467fe2b2767f765';
      const mockContent2 =
        'file,text,number,hex\nfile2.csv,Test2,456,80ad29aacf0b690b0467fe2b2767f766';

      getFilesListStub.resolves(mockFiles);
      getFileContentStub
        .onFirstCall()
        .resolves(mockContent1)
        .onSecondCall()
        .resolves(mockContent2);

      processCsvFileStub
        .onFirstCall()
        .returns({
          file: 'file1.csv',
          lines: [
            {
              text: 'Test1',
              number: 123,
              hex: '70ad29aacf0b690b0467fe2b2767f765',
            },
          ],
        })
        .onSecondCall()
        .returns({
          file: 'file2.csv',
          lines: [
            {
              text: 'Test2',
              number: 456,
              hex: '80ad29aacf0b690b0467fe2b2767f766',
            },
          ],
        });

      const result = await filesService.processAllFiles();

      expect(result).to.have.lengthOf(2);
      expect(result[0].file).to.equal('file1.csv');
      expect(result[1].file).to.equal('file2.csv');
      expect(getFilesListStub).to.have.been.calledOnce;
      expect(getFileContentStub.callCount).to.equal(2);
    });

    it('debe retornar array vacío cuando no hay archivos', async () => {
      getFilesListStub.resolves([]);

      const result = await filesService.processAllFiles();

      expect(result).to.be.an('array').that.is.empty;
      expect(getFileContentStub.callCount).to.equal(0);
    });

    it('debe retornar array vacío cuando getFilesList retorna null', async () => {
      getFilesListStub.resolves(null);

      const result = await filesService.processAllFiles();

      expect(result).to.be.an('array').that.is.empty;
    });

    it('debe omitir archivos que no tienen contenido', async () => {
      const mockFiles = ['file1.csv', 'file2.csv'];
      const mockContent1 =
        'file,text,number,hex\nfile1.csv,Test1,123,70ad29aacf0b690b0467fe2b2767f765';

      getFilesListStub.resolves(mockFiles);
      getFileContentStub
        .onFirstCall()
        .resolves(mockContent1)
        .onSecondCall()
        .resolves(null);

      processCsvFileStub.onFirstCall().returns({
        file: 'file1.csv',
        lines: [
          {
            text: 'Test1',
            number: 123,
            hex: '70ad29aacf0b690b0467fe2b2767f765',
          },
        ],
      });

      const result = await filesService.processAllFiles();

      expect(result).to.have.lengthOf(1);
      expect(result[0].file).to.equal('file1.csv');
      expect(getFileContentStub.callCount).to.equal(2);
    });

    it('debe omitir archivos que no tienen líneas válidas', async () => {
      const mockFiles = ['file1.csv', 'file2.csv'];
      const mockContent1 =
        'file,text,number,hex\nfile1.csv,Test1,123,70ad29aacf0b690b0467fe2b2767f765';
      const mockContent2 = 'file,text,number,hex';

      getFilesListStub.resolves(mockFiles);
      getFileContentStub
        .onFirstCall()
        .resolves(mockContent1)
        .onSecondCall()
        .resolves(mockContent2);

      processCsvFileStub
        .onFirstCall()
        .returns({
          file: 'file1.csv',
          lines: [
            {
              text: 'Test1',
              number: 123,
              hex: '70ad29aacf0b690b0467fe2b2767f765',
            },
          ],
        })
        .onSecondCall()
        .returns({
          file: 'file2.csv',
          lines: [],
        });

      const result = await filesService.processAllFiles();

      expect(result).to.have.lengthOf(1);
      expect(result[0].file).to.equal('file1.csv');
      expect(getFileContentStub.callCount).to.equal(2);
    });

    it('debe manejar errores al procesar archivos individuales sin fallar', async () => {
      const mockFiles = ['file1.csv', 'file2.csv'];
      const mockContent1 =
        'file,text,number,hex\nfile1.csv,Test1,123,70ad29aacf0b690b0467fe2b2767f765';

      getFilesListStub.resolves(mockFiles);
      getFileContentStub
        .onFirstCall()
        .resolves(mockContent1)
        .onSecondCall()
        .rejects(new Error('Error de red'));

      processCsvFileStub.onFirstCall().returns({
        file: 'file1.csv',
        lines: [
          {
            text: 'Test1',
            number: 123,
            hex: '70ad29aacf0b690b0467fe2b2767f765',
          },
        ],
      });

      const result = await filesService.processAllFiles();

      expect(result).to.have.lengthOf(1);
      expect(result[0].file).to.equal('file1.csv');
      expect(getFileContentStub.callCount).to.equal(2);
    });
  });

  describe('processSingleFile', () => {
    it('debe procesar un archivo correctamente', async () => {
      const mockContent =
        'file,text,number,hex\ntest.csv,Test,123,70ad29aacf0b690b0467fe2b2767f765';
      const mockProcessed = {
        file: 'test.csv',
        lines: [
          {
            text: 'Test',
            number: 123,
            hex: '70ad29aacf0b690b0467fe2b2767f765',
          },
        ],
      };

      getFileContentStub.resolves(mockContent);
      processCsvFileStub.returns(mockProcessed);

      const result = await filesService.processSingleFile('test.csv');

      expect(result).to.have.lengthOf(1);
      expect(result[0]).to.deep.equal(mockProcessed);
      expect(getFileContentStub).to.have.been.calledWith('test.csv');
      expect(processCsvFileStub).to.have.been.calledWith(
        mockContent,
        'test.csv'
      );
      expect(processCsvFileStub.callCount).to.equal(1);
    });

    it('debe retornar array vacío cuando el archivo no existe', async () => {
      getFileContentStub.resolves(null);

      const result = await filesService.processSingleFile('nonexistent.csv');

      expect(result).to.be.an('array').that.is.empty;
      expect(processCsvFileStub.callCount).to.equal(0);
    });

    it('debe retornar array vacío cuando el archivo no tiene líneas válidas', async () => {
      const mockContent = 'file,text,number,hex';
      const mockProcessed = {
        file: 'test.csv',
        lines: [],
      };

      getFileContentStub.resolves(mockContent);
      processCsvFileStub.returns(mockProcessed);

      const result = await filesService.processSingleFile('test.csv');

      expect(result).to.be.an('array').that.is.empty;
      expect(processCsvFileStub.callCount).to.equal(1);
    });

    it('debe retornar array vacío cuando hay un error al procesar', async () => {
      getFileContentStub.rejects(new Error('Error de red'));

      const result = await filesService.processSingleFile('test.csv');

      expect(result).to.be.an('array').that.is.empty;
      expect(processCsvFileStub.callCount).to.equal(0);
    });
  });
});

/* eslint-env mocha */
/* eslint-disable no-unused-expressions */
const chai = require('chai');
const expect = chai.expect;
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
chai.use(sinonChai);

describe('Tests de FilesController', () => {
  let req;
  let res;
  let next;
  let processAllFilesStub;
  let processSingleFileStub;
  let getFilesListStub;
  let filesController;
  let filesService;
  let externalApiService;

  beforeEach(() => {
    // Limpiar cache antes de crear stubs
    delete require.cache[require.resolve('./filesController')];
    delete require.cache[require.resolve('../services/filesService')];
    delete require.cache[require.resolve('../services/externalApiService')];

    req = {
      query: {},
    };
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    next = sinon.stub();

    // Importar módulos primero
    filesService = require('../services/filesService');
    externalApiService = require('../services/externalApiService');

    // Crear stubs después de importar
    processAllFilesStub = sinon.stub(filesService, 'processAllFiles');
    processSingleFileStub = sinon.stub(filesService, 'processSingleFile');
    getFilesListStub = sinon.stub(externalApiService, 'getFilesList');

    // Importar el controlador después de crear los stubs
    filesController = require('./filesController');
  });

  afterEach(() => {
    sinon.restore();
    // Limpiar cache después de cada test
    delete require.cache[require.resolve('./filesController')];
  });

  describe('getFilesData', () => {
    it('debe procesar todos los archivos cuando no se proporciona fileName', async () => {
      const mockResults = [
        {
          file: 'file1.csv',
          lines: [
            {
              text: 'Test1',
              number: 123,
              hex: '70ad29aacf0b690b0467fe2b2767f765',
            },
          ],
        },
        {
          file: 'file2.csv',
          lines: [
            {
              text: 'Test2',
              number: 456,
              hex: '80ad29aacf0b690b0467fe2b2767f766',
            },
          ],
        },
      ];

      processAllFilesStub.resolves(mockResults);

      await filesController.getFilesData(req, res, next);

      expect(processAllFilesStub).to.have.been.calledOnce;
      expect(res.status).to.have.been.calledWith(200);
      expect(res.json).to.have.been.calledWith(mockResults);
      expect(next).to.not.have.been.called;
    });

    it('debe procesar un archivo específico cuando se proporciona fileName', async () => {
      req.query.fileName = 'test.csv';
      const mockResult = [
        {
          file: 'test.csv',
          lines: [
            {
              text: 'Test',
              number: 123,
              hex: '70ad29aacf0b690b0467fe2b2767f765',
            },
          ],
        },
      ];

      processSingleFileStub.resolves(mockResult);

      await filesController.getFilesData(req, res, next);

      expect(processSingleFileStub).to.have.been.calledWith('test.csv');
      expect(processAllFilesStub).to.not.have.been.called;
      expect(res.status).to.have.been.calledWith(200);
      expect(res.json).to.have.been.calledWith(mockResult);
      expect(next).to.not.have.been.called;
    });

    it('debe llamar a next con el error cuando processAllFiles falla', async () => {
      const mockError = new Error('Error al procesar archivos');
      processAllFilesStub.rejects(mockError);

      await filesController.getFilesData(req, res, next);

      expect(next).to.have.been.calledWith(mockError);
      expect(res.status).to.not.have.been.called;
      expect(res.json).to.not.have.been.called;
    });

    it('debe llamar a next con el error cuando processSingleFile falla', async () => {
      req.query.fileName = 'test.csv';
      const mockError = new Error('Error al procesar archivo');
      processSingleFileStub.rejects(mockError);

      await filesController.getFilesData(req, res, next);

      expect(next).to.have.been.calledWith(mockError);
      expect(res.status).to.not.have.been.called;
      expect(res.json).to.not.have.been.called;
    });

    it('debe manejar fileName vacío como procesar todos los archivos', async () => {
      req.query.fileName = '';
      const mockResults = [];

      processAllFilesStub.resolves(mockResults);

      await filesController.getFilesData(req, res, next);

      expect(processAllFilesStub).to.have.been.calledOnce;
      expect(processSingleFileStub).to.not.have.been.called;
    });
  });

  describe('getFilesListEndpoint', () => {
    it('debe retornar la lista de archivos correctamente', async () => {
      const mockFiles = ['file1.csv', 'file2.csv', 'file3.csv'];
      getFilesListStub.resolves(mockFiles);

      await filesController.getFilesListEndpoint(req, res, next);

      expect(getFilesListStub).to.have.been.calledOnce;
      expect(res.status).to.have.been.calledWith(200);
      expect(res.json).to.have.been.calledWith({ files: mockFiles });
      expect(next).to.not.have.been.called;
    });

    it('debe llamar a next con el error cuando getFilesList falla', async () => {
      const mockError = new Error('Error al obtener lista de archivos');
      getFilesListStub.rejects(mockError);

      await filesController.getFilesListEndpoint(req, res, next);

      expect(next).to.have.been.calledWith(mockError);
      expect(res.status).to.not.have.been.called;
      expect(res.json).to.not.have.been.called;
    });

    it('debe retornar array vacío cuando no hay archivos', async () => {
      getFilesListStub.resolves([]);

      await filesController.getFilesListEndpoint(req, res, next);

      expect(res.status).to.have.been.calledWith(200);
      expect(res.json).to.have.been.calledWith({ files: [] });
    });
  });
});

/* eslint-env mocha */
/* eslint-disable no-unused-expressions */
const chai = require('chai');
const expect = chai.expect;
const axios = require('axios');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
chai.use(sinonChai);

describe('Tests de ExternalApiService', () => {
  let apiGetStub;
  let axiosCreateStub;
  let externalApiService;

  beforeEach(() => {
    // Limpiar la cache primero
    delete require.cache[require.resolve('./externalApiService')];

    // Crear un stub para el método get de la instancia de axios
    apiGetStub = sinon.stub();

    // Mockear axios.create para retornar nuestra instancia mockeada
    axiosCreateStub = sinon.stub(axios, 'create').returns({
      get: apiGetStub,
    });

    // Requerir el módulo después de mockear
    externalApiService = require('./externalApiService');
  });

  afterEach(() => {
    sinon.restore();
    // Limpiar la cache después de cada test
    delete require.cache[require.resolve('./externalApiService')];
  });

  describe('getFilesList', () => {
    it('debe retornar la lista de archivos correctamente', async () => {
      const mockFiles = ['file1.csv', 'file2.csv', 'file3.csv'];
      const mockResponse = {
        data: {
          files: mockFiles,
        },
      };

      apiGetStub.resolves(mockResponse);

      const result = await externalApiService.getFilesList();

      expect(result).to.deep.equal(mockFiles);
      expect(apiGetStub).to.have.been.calledWith('/files');
      expect(axiosCreateStub).to.have.been.called;
    });

    it('debe lanzar error cuando la API falla', async () => {
      const mockError = new Error('Network Error');
      apiGetStub.rejects(mockError);

      try {
        await externalApiService.getFilesList();
        expect.fail('Debe lanzar un error');
      } catch (error) {
        expect(error).to.equal(mockError);
      }
    });
  });

  describe('getFileContent', () => {
    it('debe retornar el contenido del archivo correctamente', async () => {
      const mockContent =
        'file,text,number,hex\ntest.csv,Test,123,70ad29aacf0b690b0467fe2b2767f765';
      const mockResponse = {
        data: mockContent,
      };

      apiGetStub.resolves(mockResponse);

      const result = await externalApiService.getFileContent('test.csv');

      expect(result).to.equal(mockContent);
      expect(apiGetStub).to.have.been.calledWith('/file/test.csv');
    });

    it('debe retornar null cuando el archivo no existe', async () => {
      const mockError = {
        message: 'Not Found',
        response: {
          status: 404,
        },
      };
      apiGetStub.rejects(mockError);

      const result = await externalApiService.getFileContent('nonexistent.csv');

      expect(result).to.be.null;
    });

    it('debe retornar null cuando hay un error de red', async () => {
      const mockError = new Error('Network Error');
      apiGetStub.rejects(mockError);

      const result = await externalApiService.getFileContent('test.csv');

      expect(result).to.be.null;
    });
  });
});

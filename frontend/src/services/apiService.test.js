import { getFilesData, getFilesList } from './apiService';

global.fetch = jest.fn();

describe('apiService', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('getFilesData', () => {
    it('debe obtener datos de archivos sin fileName', async () => {
      const mockData = [{ file: 'file1.csv', lines: [] }];
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await getFilesData();

      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/files/data');
      expect(result).toEqual(mockData);
    });

    it('debe obtener datos de archivos con fileName', async () => {
      const mockData = [{ file: 'file1.csv', lines: [] }];
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await getFilesData('file1.csv');

      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/files/data?fileName=file1.csv'
      );
      expect(result).toEqual(mockData);
    });

    it('debe lanzar error cuando la respuesta no es ok', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      });

      await expect(getFilesData()).rejects.toThrow(
        'Error 500: Internal Server Error'
      );
    });

    it('debe lanzar error en caso de fallo de red', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(getFilesData()).rejects.toThrow('Network error');
    });
  });

  describe('getFilesList', () => {
    it('debe obtener la lista de archivos', async () => {
      const mockData = { files: ['file1.csv', 'file2.csv'] };
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });

      const result = await getFilesList();

      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/files/list');
      expect(result).toEqual(['file1.csv', 'file2.csv']);
    });

    it('debe retornar array vacío cuando files es undefined', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      const result = await getFilesList();

      expect(result).toEqual([]);
    });

    it('debe lanzar error cuando la respuesta no es ok', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      });

      await expect(getFilesList()).rejects.toThrow('Error 404: Not Found');
    });
  });
});

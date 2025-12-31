import { fetchFiles, setFilterFileName } from './filesActions';
import {
  FETCH_FILES_START,
  FETCH_FILES_SUCCESS,
  FETCH_FILES_FAILURE,
  SET_FILTER_FILE_NAME,
} from './types';
import { getFilesData } from '../../services/apiService';

jest.mock('../../services/apiService');

describe('filesActions', () => {
  describe('setFilterFileName', () => {
    it('debe retornar acción con fileName', () => {
      const fileName = 'file1.csv';
      const action = setFilterFileName(fileName);

      expect(action).toEqual({
        type: SET_FILTER_FILE_NAME,
        payload: fileName,
      });
    });

    it('debe retornar acción con null', () => {
      const action = setFilterFileName(null);

      expect(action).toEqual({
        type: SET_FILTER_FILE_NAME,
        payload: null,
      });
    });
  });

  describe('fetchFiles', () => {
    let dispatch;

    beforeEach(() => {
      dispatch = jest.fn();
      getFilesData.mockClear();
    });

    it('debe dispatch FETCH_FILES_START y FETCH_FILES_SUCCESS en caso de éxito', async () => {
      const mockData = [{ file: 'file1.csv', lines: [] }];
      getFilesData.mockResolvedValueOnce(mockData);

      await fetchFiles()(dispatch);

      expect(dispatch).toHaveBeenCalledWith({ type: FETCH_FILES_START });
      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_FILES_SUCCESS,
        payload: mockData,
      });
    });

    it('debe llamar getFilesData con fileName cuando se proporciona', async () => {
      const mockData = [{ file: 'file1.csv', lines: [] }];
      getFilesData.mockResolvedValueOnce(mockData);

      await fetchFiles('file1.csv')(dispatch);

      expect(getFilesData).toHaveBeenCalledWith('file1.csv');
    });

    it('debe dispatch FETCH_FILES_START y FETCH_FILES_FAILURE en caso de error', async () => {
      const errorMessage = 'Network error';
      getFilesData.mockRejectedValueOnce(new Error(errorMessage));

      await fetchFiles()(dispatch);

      expect(dispatch).toHaveBeenCalledWith({ type: FETCH_FILES_START });
      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_FILES_FAILURE,
        payload: errorMessage,
      });
    });

    it('debe usar mensaje de error por defecto cuando el error no tiene mensaje', async () => {
      getFilesData.mockRejectedValueOnce(new Error());

      await fetchFiles()(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: FETCH_FILES_FAILURE,
        payload: 'Error al cargar los datos',
      });
    });
  });
});

import {
  FETCH_FILES_START,
  FETCH_FILES_SUCCESS,
  FETCH_FILES_FAILURE,
  SET_FILTER_FILE_NAME,
} from './types';
import { getFilesData } from '../../services/apiService';

export const fetchFiles = (fileName = null) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_FILES_START });

    try {
      const data = await getFilesData(fileName);
      dispatch({
        type: FETCH_FILES_SUCCESS,
        payload: data,
      });
    } catch (error) {
      dispatch({
        type: FETCH_FILES_FAILURE,
        payload: error.message || 'Error al cargar los datos',
      });
    }
  };
};

export const setFilterFileName = (fileName) => {
  return {
    type: SET_FILTER_FILE_NAME,
    payload: fileName,
  };
};

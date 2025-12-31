import filesReducer from './filesReducer';
import {
  FETCH_FILES_START,
  FETCH_FILES_SUCCESS,
  FETCH_FILES_FAILURE,
  SET_FILTER_FILE_NAME,
} from '../actions/types';

describe('filesReducer', () => {
  const initialState = {
    data: [],
    loading: false,
    error: null,
    filterFileName: null,
  };

  it('debe retornar el estado inicial', () => {
    expect(filesReducer(undefined, {})).toEqual(initialState);
  });

  it('debe manejar FETCH_FILES_START', () => {
    const action = { type: FETCH_FILES_START };
    const expectedState = {
      ...initialState,
      loading: true,
      error: null,
    };

    expect(filesReducer(initialState, action)).toEqual(expectedState);
  });

  it('debe manejar FETCH_FILES_SUCCESS', () => {
    const mockData = [{ file: 'file1.csv', lines: [] }];
    const action = {
      type: FETCH_FILES_SUCCESS,
      payload: mockData,
    };
    const expectedState = {
      ...initialState,
      loading: false,
      data: mockData,
      error: null,
    };

    expect(filesReducer(initialState, action)).toEqual(expectedState);
  });

  it('debe manejar FETCH_FILES_FAILURE', () => {
    const errorMessage = 'Error de prueba';
    const action = {
      type: FETCH_FILES_FAILURE,
      payload: errorMessage,
    };
    const expectedState = {
      ...initialState,
      loading: false,
      error: errorMessage,
    };

    expect(filesReducer(initialState, action)).toEqual(expectedState);
  });

  it('debe manejar SET_FILTER_FILE_NAME', () => {
    const fileName = 'file1.csv';
    const action = {
      type: SET_FILTER_FILE_NAME,
      payload: fileName,
    };
    const expectedState = {
      ...initialState,
      filterFileName: fileName,
    };

    expect(filesReducer(initialState, action)).toEqual(expectedState);
  });

  it('debe manejar SET_FILTER_FILE_NAME con null', () => {
    const action = {
      type: SET_FILTER_FILE_NAME,
      payload: null,
    };
    const expectedState = {
      ...initialState,
      filterFileName: null,
    };

    expect(filesReducer(initialState, action)).toEqual(expectedState);
  });
});

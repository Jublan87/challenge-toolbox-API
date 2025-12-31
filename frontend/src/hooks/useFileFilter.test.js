import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useFileFilter } from './useFileFilter';
import filesReducer from '../store/reducers/filesReducer';
import { getFilesList } from '../services/apiService';
import { setFilterFileName } from '../store/actions/filesActions';

jest.mock('../services/apiService');
jest.mock('../store/actions/filesActions');

const createMockStore = (initialState) => {
  return configureStore({
    reducer: {
      files: filesReducer,
    },
    preloadedState: {
      files: initialState,
    },
  });
};

const wrapper = ({ children, store }) => (
  <Provider store={store}>{children}</Provider>
);

describe('useFileFilter', () => {
  beforeEach(() => {
    getFilesList.mockClear();
    setFilterFileName.mockClear();
    setFilterFileName.mockImplementation((fileName) => ({
      type: 'SET_FILTER_FILE_NAME',
      payload: fileName,
    }));
  });

  it('debe cargar la lista de archivos al montar', async () => {
    const mockFiles = ['file1.csv', 'file2.csv'];
    getFilesList.mockResolvedValueOnce(mockFiles);

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    const { result } = renderHook(() => useFileFilter(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    await waitFor(() => {
      expect(result.current.filesList).toEqual(mockFiles);
    });

    expect(getFilesList).toHaveBeenCalled();
  });

  it('debe inicializar selectedFile desde filterFileName del store', () => {
    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: 'file1.csv',
    });

    getFilesList.mockResolvedValueOnce([]);

    const { result } = renderHook(() => useFileFilter(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(result.current.selectedFile).toBe('file1.csv');
  });

  it('debe manejar el cambio de filtro', async () => {
    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    getFilesList.mockResolvedValueOnce([]);

    const { result } = renderHook(() => useFileFilter(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    await act(async () => {
      result.current.handleFilterChange('file1.csv');
    });

    expect(result.current.selectedFile).toBe('file1.csv');
    expect(setFilterFileName).toHaveBeenCalledWith('file1.csv');
  });

  it('debe manejar la limpieza del filtro', async () => {
    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: 'file1.csv',
    });

    getFilesList.mockResolvedValueOnce([]);

    const { result } = renderHook(() => useFileFilter(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    await act(async () => {
      result.current.handleClearFilter();
    });

    expect(result.current.selectedFile).toBe('');
    expect(setFilterFileName).toHaveBeenCalledWith(null);
  });
});

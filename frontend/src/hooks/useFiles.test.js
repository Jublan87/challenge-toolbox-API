import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useFiles } from './useFiles';
import filesReducer from '../store/reducers/filesReducer';
import { fetchFiles } from '../store/actions/filesActions';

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

describe('useFiles', () => {
  beforeEach(() => {
    fetchFiles.mockClear();
    fetchFiles.mockReturnValue((dispatch) => Promise.resolve());
  });

  it('debe retornar datos de archivos del store', () => {
    const initialState = {
      data: [{ file: 'file1.csv', lines: [] }],
      loading: false,
      error: null,
      filterFileName: null,
    };
    const store = createMockStore(initialState);

    const { result } = renderHook(() => useFiles(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(result.current.data).toEqual(initialState.data);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('debe dispatch fetchFiles al montar', () => {
    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    renderHook(() => useFiles(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(fetchFiles).toHaveBeenCalledWith(null);
  });

  it('debe dispatch fetchFiles cuando filterFileName cambia', () => {
    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: 'file1.csv',
    });

    renderHook(() => useFiles(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(fetchFiles).toHaveBeenCalledWith('file1.csv');
  });
});

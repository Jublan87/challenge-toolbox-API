import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import FileFilter from './FileFilter';
import { useFileFilter } from '../hooks/useFileFilter';
import filesReducer from '../store/reducers/filesReducer';

jest.mock('../hooks/useFileFilter');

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

describe('FileFilter Component', () => {
  beforeEach(() => {
    useFileFilter.mockClear();
  });

  it('debe renderizar el dropdown de filtro', () => {
    useFileFilter.mockReturnValue({
      filesList: ['file1.csv', 'file2.csv'],
      selectedFile: '',
      handleFilterChange: jest.fn(),
      handleClearFilter: jest.fn(),
    });

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    render(
      <Provider store={store}>
        <FileFilter />
      </Provider>
    );

    expect(screen.getByText('Todos los archivos')).toBeInTheDocument();
  });

  it('debe mostrar la lista de archivos en el dropdown', () => {
    const filesList = ['file1.csv', 'file2.csv'];
    useFileFilter.mockReturnValue({
      filesList,
      selectedFile: '',
      handleFilterChange: jest.fn(),
      handleClearFilter: jest.fn(),
    });

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    render(
      <Provider store={store}>
        <FileFilter />
      </Provider>
    );

    expect(screen.getByText('file1.csv')).toBeInTheDocument();
    expect(screen.getByText('file2.csv')).toBeInTheDocument();
  });

  it('debe mostrar el botón limpiar cuando hay un archivo seleccionado', () => {
    useFileFilter.mockReturnValue({
      filesList: ['file1.csv'],
      selectedFile: 'file1.csv',
      handleFilterChange: jest.fn(),
      handleClearFilter: jest.fn(),
    });

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: 'file1.csv',
    });

    render(
      <Provider store={store}>
        <FileFilter />
      </Provider>
    );

    expect(screen.getByText('Limpiar')).toBeInTheDocument();
  });

  it('no debe mostrar el botón limpiar cuando no hay archivo seleccionado', () => {
    useFileFilter.mockReturnValue({
      filesList: ['file1.csv'],
      selectedFile: '',
      handleFilterChange: jest.fn(),
      handleClearFilter: jest.fn(),
    });

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    render(
      <Provider store={store}>
        <FileFilter />
      </Provider>
    );

    expect(screen.queryByText('Limpiar')).not.toBeInTheDocument();
  });

  it('debe llamar handleFilterChange cuando se selecciona un archivo', () => {
    const handleFilterChange = jest.fn();
    useFileFilter.mockReturnValue({
      filesList: ['file1.csv'],
      selectedFile: '',
      handleFilterChange,
      handleClearFilter: jest.fn(),
    });

    const store = createMockStore({
      data: [],
      loading: false,
      error: null,
      filterFileName: null,
    });

    render(
      <Provider store={store}>
        <FileFilter />
      </Provider>
    );

    const select = screen.getByRole('combobox');
    select.value = 'file1.csv';
    select.dispatchEvent(new Event('change', { bubbles: true }));

    expect(handleFilterChange).toHaveBeenCalled();
  });
});

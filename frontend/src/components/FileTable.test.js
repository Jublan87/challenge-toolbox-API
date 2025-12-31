import React from 'react';
import { render, screen } from '@testing-library/react';
import FileTable from './FileTable';

describe('FileTable Component', () => {
  it('debe renderizar "No hay datos para mostrar" cuando los datos están vacíos', () => {
    render(<FileTable data={[]} />);
    expect(screen.getByText('No hay datos para mostrar')).toBeInTheDocument();
  });

  it('debe renderizar "No hay datos para mostrar" cuando los datos son null', () => {
    render(<FileTable data={null} />);
    expect(screen.getByText('No hay datos para mostrar')).toBeInTheDocument();
  });

  it('debe renderizar la tabla con datos', () => {
    const mockData = [
      {
        file: 'file1.csv',
        lines: [
          {
            text: 'Test text',
            number: 123,
            hex: '70ad29aacf0b690b0467fe2b2767f765',
          },
        ],
      },
    ];

    render(<FileTable data={mockData} />);
    expect(screen.getByText('File Name')).toBeInTheDocument();
    expect(screen.getByText('Text')).toBeInTheDocument();
    expect(screen.getByText('Number')).toBeInTheDocument();
    expect(screen.getByText('Hex')).toBeInTheDocument();
    expect(screen.getByText('file1.csv')).toBeInTheDocument();
    expect(screen.getByText('Test text')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
    expect(
      screen.getByText('70ad29aacf0b690b0467fe2b2767f765')
    ).toBeInTheDocument();
  });

  it('debe renderizar múltiples filas de múltiples archivos', () => {
    const mockData = [
      {
        file: 'file1.csv',
        lines: [
          {
            text: 'Text 1',
            number: 1,
            hex: '70ad29aacf0b690b0467fe2b2767f765',
          },
        ],
      },
      {
        file: 'file2.csv',
        lines: [
          {
            text: 'Text 2',
            number: 2,
            hex: 'd33a8ca5d36d3106219f66f939774cf5',
          },
        ],
      },
    ];

    render(<FileTable data={mockData} />);
    expect(screen.getByText('file1.csv')).toBeInTheDocument();
    expect(screen.getByText('file2.csv')).toBeInTheDocument();
    expect(screen.getByText('Text 1')).toBeInTheDocument();
    expect(screen.getByText('Text 2')).toBeInTheDocument();
  });
});

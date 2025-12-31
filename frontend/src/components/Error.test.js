import React from 'react';
import { render, screen } from '@testing-library/react';
import Error from './Error';

describe('Error Component', () => {
  it('debe renderizar el mensaje de error', () => {
    const message = 'Error de prueba';
    render(<Error message={message} />);
    expect(screen.getByText('Error al cargar los datos')).toBeInTheDocument();
    expect(screen.getByText(message)).toBeInTheDocument();
  });

  it('debe renderizar mensaje por defecto cuando no se proporciona mensaje', () => {
    render(<Error />);
    expect(screen.getByText('Error al cargar los datos')).toBeInTheDocument();
    expect(
      screen.getByText('Ocurrió un error al intentar cargar los archivos.')
    ).toBeInTheDocument();
  });
});

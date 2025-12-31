import React from 'react';
import { render, screen } from '@testing-library/react';
import Loading from './Loading';

describe('Loading Component', () => {
  it('debe renderizar el spinner de carga', () => {
    render(<Loading />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('debe tener texto oculto visualmente', () => {
    render(<Loading />);
    const hiddenText = screen.getByText('Cargando...');
    expect(hiddenText).toBeInTheDocument();
    expect(hiddenText).toHaveClass('visually-hidden');
  });
});

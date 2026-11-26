import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows Cobrapp and TuVentas as featured portfolio projects', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: /Cobrapp/ })).toHaveAttribute('href', 'https://cobrapp.net/');
  expect(screen.getByRole('link', { name: /TuVentas/ })).toHaveAttribute('href', 'https://tuventas.net/');
});

test('switches the portfolio content and document language', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to English' }));
  expect(screen.getByRole('heading', { name: 'Projects out in the world.' })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('en');

  fireEvent.click(screen.getByRole('button', { name: 'Cambiar a español' }));
  expect(screen.getByRole('heading', { name: 'Proyectos que ya están en marcha.' })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('es');
});

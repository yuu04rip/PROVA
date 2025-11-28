import { render, screen } from '@testing-library/react';
import App from './App';

test('renders banking app header', () => {
  render(<App />);
  const headerElement = screen.getByRole('heading', { name: /Banking App/i });
  expect(headerElement).toBeInTheDocument();
});

test('renders login page when not authenticated', () => {
  render(<App />);
  const welcomeText = screen.getByText(/Benvenuto/i);
  expect(welcomeText).toBeInTheDocument();
});

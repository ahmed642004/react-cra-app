import { render, screen } from '@testing-library/react';
import App from './App';

test('renders heading', () => {
  render(<App />);
  const heading = screen.getByText(/React \+ Create React App/i);
  expect(heading).toBeInTheDocument();
});

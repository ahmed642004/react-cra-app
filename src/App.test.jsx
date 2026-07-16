import { render, screen } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import App from './App';

test('renders heading', () => {
  render(
    <HashRouter>
      <App />
    </HashRouter>
  );
  const heading = screen.getByText(/React \+ Create React App/i);
  expect(heading).toBeInTheDocument();
});

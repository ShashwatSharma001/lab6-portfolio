import { render, screen } from '@testing-library/react';
import Header from '../components/Header.jsx';
import { BrowserRouter } from 'react-router-dom';

test('renders main navigation links', () => {
  render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>
  );

  expect(screen.getByText(/Home/i)).toBeInTheDocument();
  expect(screen.getByText(/About/i)).toBeInTheDocument();
  expect(screen.getByText(/Projects/i)).toBeInTheDocument();
});

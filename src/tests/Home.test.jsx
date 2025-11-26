import { render, screen } from '@testing-library/react';
import Home from '../pages/Home.jsx';
import { BrowserRouter } from 'react-router-dom';

test('renders home heading with name', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );

  const heading = screen.getByRole('heading', {
    name: /shashwat sharma/i,
  });
  expect(heading).toBeInTheDocument();
});

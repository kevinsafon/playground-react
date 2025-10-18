import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders the main heading', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { name: /rsbuild with react/i });
    expect(heading).toBeInTheDocument();
  });

  test('renders the description text', () => {
    render(<App />);
    const description = screen.getByText(/start building amazing things with rsbuild/i);
    expect(description).toBeInTheDocument();
  });

  test('has the correct content wrapper', () => {
    render(<App />);
    const contentDiv = screen.getByRole('heading').parentElement;
    expect(contentDiv).toHaveClass('content');
  });
});

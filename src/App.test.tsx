import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App';

// Helper to render components with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <MemoryRouter>
      {component}
    </MemoryRouter>
  );
};

describe('App', () => {
  test('renders the main heading', () => {
    renderWithRouter(<App />);
    const heading = screen.getByRole('heading', { name: /Book Management System/i });
    expect(heading).toBeInTheDocument();
  });

  test('renders the description text', () => {
    renderWithRouter(<App />);
    const description = screen.getByText(/Welcome to the Book Management System! Manage your personal library with ease/i);
    expect(description).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    renderWithRouter(<App />);
    const viewBooksLink = screen.getByRole('link', { name: /View All Books/i });
    const addBookLink = screen.getByRole('link', { name: /Add New Book/i });
    
    expect(viewBooksLink).toBeInTheDocument();
    expect(addBookLink).toBeInTheDocument();
  });

  test('navigation links have correct href attributes', () => {
    renderWithRouter(<App />);
    const viewBooksLink = screen.getByRole('link', { name: /View All Books/i });
    const addBookLink = screen.getByRole('link', { name: /Add New Book/i });
    
    expect(viewBooksLink).toHaveAttribute('href', '/books');
    expect(addBookLink).toHaveAttribute('href', '/new');
  });
});

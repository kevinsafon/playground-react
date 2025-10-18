import './App.css';
import { Link } from 'react-router';

const App = () => {
  return (
    <div className="content">
      <h1>Book Management System</h1>
      <div className="navigation">
        <Link to="/books" className="view-books-link">
          📚 View All Books
        </Link>
        <Link to="/new" className="new-book-link">
          + Add New Book
        </Link>
      </div>
      <div className="books-container">
        <p>Welcome to the Book Management System! Manage your personal library with ease.</p>
      </div>
    </div>
  );
};

export default App;

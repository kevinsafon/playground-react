import React from 'react';
import { Link } from 'react-router';
import './Books.css';

const Books: React.FC = () => {
  return (
    <div className="books-container">
      <div className="books-header">
        <h1>Book Library</h1>
        <div className="header-actions">
          <Link to="/new" className="add-book-button">
            + Add New Book
          </Link>
          <Link to="/" className="home-button">
            Home
          </Link>
        </div>
      </div>

      <div className="filters-section">
        <h3>Search & Filter</h3>
        <div className="filters-container">
          <div className="filter-group">
            <label htmlFor="title-search">Search by Title:</label>
            <input
              type="text"
              id="title-search"
              name="title"
              placeholder="Enter book title..."
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category-filter">Filter by Category:</label>
          </div>

          <button className="clear-filters-button">
            Clear Filters
          </button>
        </div>
      </div>

        <div className="table-container">
          <table className="books-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Publication Date</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
            </tbody>
          </table>
        </div>
    </div>
  );
};

export default Books;

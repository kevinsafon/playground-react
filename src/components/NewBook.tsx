import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import './NewBook.css';

const NewBook: React.FC = () => {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});


  return (
    <div className="new-book-container">
      <div className="new-book-header">
        <h1>Create New Book</h1>
        <div className="header-buttons">
          <button 
            type="button" 
            onClick={() => navigate('/books')}
            className="back-button"
          >
            ← Back to Books
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="home-button"
          >
            🏠 Home
          </button>
        </div>
      </div>

      <form className="new-book-form">        
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            className={errors.title ? 'error' : ''}
            placeholder="Enter book title"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="submit-button"
          >
            Create Book
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')}
            className="cancel-button"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewBook;

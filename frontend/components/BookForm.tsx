import React, { useState, useEffect } from 'react';
import { Book, BookFormData, BookFormErrors } from '../types/book';
import { validateBookForm, hasErrors } from '../utils/validation';

interface BookFormProps {
  book?: Book | null;
  onSubmit: (data: { title: string; author: string; year: number }) => void;
  onCancel: () => void;
  loading?: boolean;
}

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel, loading = false }) => {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    year: '',
  });
  const [errors, setErrors] = useState<BookFormErrors>({});

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        year: book.year.toString(),
      });
    }
  }, [book]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof BookFormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateBookForm(formData);
    setErrors(validationErrors);

    if (!hasErrors(validationErrors)) {
      onSubmit({
        title: formData.title.trim(),
        author: formData.author.trim(),
        year: parseInt(formData.year),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`input ${errors.title ? 'border-red-500' : ''}`}
          placeholder="Enter book title"
          disabled={loading}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
          Author *
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className={`input ${errors.author ? 'border-red-500' : ''}`}
          placeholder="Enter author name"
          disabled={loading}
        />
        {errors.author && (
          <p className="mt-1 text-sm text-red-600">{errors.author}</p>
        )}
      </div>

      <div>
        <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-1">
          Year *
        </label>
        <input
          type="number"
          id="year"
          name="year"
          value={formData.year}
          onChange={handleChange}
          className={`input ${errors.year ? 'border-red-500' : ''}`}
          placeholder="Enter publication year"
          min="1800"
          max="2024"
          disabled={loading}
        />
        {errors.year && (
          <p className="mt-1 text-sm text-red-600">{errors.year}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn btn-secondary"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Saving...' : book ? 'Update Book' : 'Add Book'}
        </button>
      </div>
    </form>
  );
};

export default BookForm; 
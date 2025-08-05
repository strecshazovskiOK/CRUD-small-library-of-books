import React from 'react';
import { Book } from '../types/book';
import { Edit, Trash2, Eye } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
  onView: (id: number) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onEdit, onDelete, onView }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">
          {book.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onView(book.id)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="View details"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={() => onEdit(book)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
            title="Edit book"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
            title="Delete book"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center">
          <span className="text-sm font-medium text-gray-600 w-16">Author:</span>
          <span className="text-gray-800">{book.author}</span>
        </div>
        <div className="flex items-center">
          <span className="text-sm font-medium text-gray-600 w-16">Year:</span>
          <span className="text-gray-800">{book.year}</span>
        </div>
        <div className="flex items-center">
          <span className="text-sm font-medium text-gray-600 w-16">Added:</span>
          <span className="text-gray-800 text-sm">
            {new Date(book.created_at).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BookCard; 
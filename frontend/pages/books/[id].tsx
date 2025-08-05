import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { bookAPI } from '../../services/api';
import { Book } from '../../types/book';
import BookForm from '../../components/BookForm';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';

const BookDetail: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchBook();
    }
  }, [id]);

  const fetchBook = async () => {
    if (!id) return;
    
    setLoading(true);
    try {
      const bookData = await bookAPI.getById(Number(id));
      setBook(bookData);
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch book';
      toast.error(message);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const handleEditBook = async (bookData: { title: string; author: string; year: number }) => {
    if (!book) return;
    
    try {
      const updatedBook = await bookAPI.update(book.id, bookData);
      setBook(updatedBook);
      setShowEditModal(false);
      toast.success('Book updated successfully!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update book';
      toast.error(message);
    }
  };

  const handleDeleteBook = async () => {
    if (!book) return;
    
    if (!confirm('Are you sure you want to delete this book?')) return;
    
    try {
      await bookAPI.delete(book.id);
      toast.success('Book deleted successfully!');
      router.push('/');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to delete book';
      toast.error(message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Book Not Found</h2>
          <p className="text-gray-600 mb-4">The book you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/')}
            className="btn btn-primary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </button>
          
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
              <p className="text-xl text-gray-600">by {book.author}</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowEditModal(true)}
                className="btn btn-primary flex items-center space-x-2"
              >
                <Edit size={16} />
                <span>Edit</span>
              </button>
              <button
                onClick={handleDeleteBook}
                className="btn btn-danger flex items-center space-x-2"
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>

        {/* Book Details */}
        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Book Information</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Title</span>
                  <span className="text-lg text-gray-900">{book.title}</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Author</span>
                  <span className="text-lg text-gray-900">{book.author}</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Publication Year</span>
                  <span className="text-lg text-gray-900">{book.year}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Metadata</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Added to Library</span>
                  <span className="text-lg text-gray-900">
                    {new Date(book.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Last Updated</span>
                  <span className="text-lg text-gray-900">
                    {new Date(book.updated_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-600 block">Book ID</span>
                  <span className="text-lg text-gray-900 font-mono">#{book.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 card">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">About This Book</h2>
          <div className="prose max-w-none">
            <p className="text-gray-600">
              This book was published in {book.year} by {book.author}. 
              It has been part of your library since {new Date(book.created_at).toLocaleDateString()}.
            </p>
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="text-sm font-medium text-blue-800 mb-2">Quick Actions</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  Edit book details
                </button>
                <span className="text-blue-400">•</span>
                <button
                  onClick={() => router.push('/')}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  View all books
                </button>
                <span className="text-blue-400">•</span>
                <button
                  onClick={handleDeleteBook}
                  className="text-sm text-red-600 hover:text-red-800 underline"
                >
                  Remove from library
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Book Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Book"
      >
        <BookForm
          book={book}
          onSubmit={handleEditBook}
          onCancel={() => setShowEditModal(false)}
        />
      </Modal>
    </div>
  );
};

export default BookDetail; 
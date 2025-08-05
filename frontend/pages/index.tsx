import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Plus, BookOpen, Link } from 'lucide-react';
import { useBookContext } from '../context/BookContext';
import { bookAPI } from '../services/api';
import BookCard from '../components/BookCard';
import BookForm from '../components/BookForm';
import Modal from '../components/Modal';
import URLProcessor from '../components/URLProcessor';
import { Book } from '../types/book';
import toast from 'react-hot-toast';

const Dashboard: React.FC = () => {
  const router = useRouter();
  const { state, dispatch } = useBookContext();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [activeTab, setActiveTab] = useState<'books' | 'url'>('books');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const books = await bookAPI.getAll();
      dispatch({ type: 'SET_BOOKS', payload: books });
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch books';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const handleAddBook = async (bookData: { title: string; author: string; year: number }) => {
    try {
      const newBook = await bookAPI.create(bookData);
      dispatch({ type: 'ADD_BOOK', payload: newBook });
      setShowAddModal(false);
      toast.success('Book added successfully!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to add book';
      toast.error(message);
    }
  };

  const handleEditBook = async (bookData: { title: string; author: string; year: number }) => {
    if (!editingBook) return;
    
    try {
      const updatedBook = await bookAPI.update(editingBook.id, bookData);
      dispatch({ type: 'UPDATE_BOOK', payload: updatedBook });
      setShowEditModal(false);
      setEditingBook(null);
      toast.success('Book updated successfully!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update book';
      toast.error(message);
    }
  };

  const handleDeleteBook = async (id: number) => {
    if (!confirm('Are you sure you want to delete this book?')) return;
    
    try {
      await bookAPI.delete(id);
      dispatch({ type: 'DELETE_BOOK', payload: id });
      toast.success('Book deleted successfully!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to delete book';
      toast.error(message);
    }
  };

  const handleViewBook = (id: number) => {
    router.push(`/books/${id}`);
  };

  const openEditModal = (book: Book) => {
    setEditingBook(book);
    setShowEditModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ByFood Library Management
          </h1>
          <p className="text-gray-600">
            Manage your book collection and process URLs with ease
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('books')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'books'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <BookOpen className="inline-block w-4 h-4 mr-2" />
                Books
              </button>
              <button
                onClick={() => setActiveTab('url')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'url'
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Link className="inline-block w-4 h-4 mr-2" />
                URL Processor
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'books' ? (
          <div>
            {/* Books Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Book Collection ({state.books.length})
                </h2>
                <p className="text-gray-600 mt-1">
                  Manage your library with full CRUD operations
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-primary flex items-center space-x-2"
              >
                <Plus size={16} />
                <span>Add Book</span>
              </button>
            </div>

            {/* Books Grid */}
            {state.loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading books...</p>
              </div>
            ) : state.books.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No books</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Get started by adding your first book.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="btn btn-primary"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Book
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {state.books.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onEdit={openEditModal}
                    onDelete={handleDeleteBook}
                    onView={handleViewBook}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl">
            <URLProcessor />
          </div>
        )}
      </div>

      {/* Add Book Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Book"
      >
        <BookForm
          onSubmit={handleAddBook}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* Edit Book Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingBook(null);
        }}
        title="Edit Book"
      >
        <BookForm
          book={editingBook}
          onSubmit={handleEditBook}
          onCancel={() => {
            setShowEditModal(false);
            setEditingBook(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default Dashboard; 
'use client';

import { useState, useEffect } from 'react';
import { Book, bookAPI } from '@/lib/api';
import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';
import SearchBar from '@/components/SearchBar';
import { Plus, BookOpen, Loader2 } from 'lucide-react';

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  // Fetch books on mount
  useEffect(() => {
    fetchBooks();
  }, []);

  // Filter books when search term or genre changes
  useEffect(() => {
    filterBooks();
  }, [books, searchTerm, selectedGenre]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await bookAPI.getAll();
      setBooks(data);
    } catch (err) {
      setError('Failed to fetch books. Please try again.');
      console.error('Error fetching books:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterBooks = () => {
    let filtered = [...books];

    // Filter by search term (title or author)
    if (searchTerm) {
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          book.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by genre
    if (selectedGenre) {
      filtered = filtered.filter((book) => book.genre === selectedGenre);
    }

    setFilteredBooks(filtered);
  };

  const handleAddBook = async (bookData: Omit<Book, 'id' | 'createdAt'>) => {
    try {
      setIsSubmitting(true);
      const newBook = await bookAPI.create(bookData);
      setBooks([newBook, ...books]);
      setIsFormOpen(false);
    } catch (err) {
      console.error('Error adding book:', err);
      alert('Failed to add book. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateBook = async (bookData: Omit<Book, 'id' | 'createdAt'>) => {
    if (!editingBook) return;

    try {
      setIsSubmitting(true);
      const updatedBook = await bookAPI.update(editingBook.id, bookData);
      setBooks(books.map((book) => (book.id === editingBook.id ? updatedBook : book)));
      setIsFormOpen(false);
      setEditingBook(null);
    } catch (err) {
      console.error('Error updating book:', err);
      alert('Failed to update book. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteBook = async (id: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await bookAPI.delete(id);
      setBooks(books.filter((book) => book.id !== id));
    } catch (err) {
      console.error('Error deleting book:', err);
      alert('Failed to delete book. Please try again.');
    }
  };

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingBook(null);
  };

  // Get unique genres for filter
  const genres = Array.from(new Set(books.map((book) => book.genre))).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Book Management System</h1>
                <p className="text-sm text-gray-600">Manage your book collection with ease</p>
              </div>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Add Book</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          genres={genres}
        />

        {/* Stats */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredBooks.length}</span> of{' '}
            <span className="font-semibold text-gray-900">{books.length}</span> books
          </p>
          {(searchTerm || selectedGenre) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedGenre('');
              }}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600">Loading books...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
            <button
              onClick={fetchBooks}
              className="mt-2 text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredBooks.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchTerm || selectedGenre ? 'No books found' : 'No books yet'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedGenre
                ? 'Try adjusting your search or filter criteria'
                : 'Get started by adding your first book'}
            </p>
            {!searchTerm && !selectedGenre && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Add Your First Book</span>
              </button>
            )}
          </div>
        )}

        {/* Books Grid */}
        {!isLoading && !error && filteredBooks.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onEdit={handleEditClick}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}
      </main>

      {/* Book Form Modal */}
      {isFormOpen && (
        <BookForm
          book={editingBook}
          onSubmit={editingBook ? handleUpdateBook : handleAddBook}
          onClose={handleCloseForm}
          isLoading={isSubmitting}
        />
      )}
    </div>
  );
}

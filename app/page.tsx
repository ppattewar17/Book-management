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
    <div className="min-h-screen animated-gradient">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-3 rounded-2xl shadow-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Book Management System
                </h1>
                <p className="text-sm text-gray-600">Manage your book collection with ease</p>
              </div>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="btn-glow flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              <span className="font-semibold">Add Book</span>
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
        <div className="mb-6 glass rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-gray-700">
              Showing <span className="font-bold text-purple-600">{filteredBooks.length}</span> of{' '}
              <span className="font-bold text-blue-600">{books.length}</span> books
            </p>
          </div>
          {(searchTerm || selectedGenre) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedGenre('');
              }}
              className="text-sm text-purple-600 hover:text-purple-700 font-semibold hover:underline transition-all"
            >
              Clear filters ✕
            </button>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <Loader2 className="w-16 h-16 text-purple-600 animate-spin" />
              <div className="absolute inset-0 w-16 h-16 border-4 border-purple-200 rounded-full animate-pulse"></div>
            </div>
            <p className="mt-6 text-gray-700 font-medium">Loading your books...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="glass rounded-xl p-6 mb-6 border-l-4 border-red-500">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-xl">⚠</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-red-800 font-semibold mb-1">Oops! Something went wrong</h3>
                <p className="text-red-700">{error}</p>
                <button
                  onClick={fetchBooks}
                  className="mt-3 text-sm text-red-600 hover:text-red-700 font-semibold hover:underline"
                >
                  Try again →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && filteredBooks.length === 0 && (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full mb-6">
              <BookOpen className="w-20 h-20 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {searchTerm || selectedGenre ? 'No books found' : 'Your library is empty'}
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm || selectedGenre
                ? 'Try adjusting your search or filter criteria to find what you\'re looking for'
                : 'Start building your collection by adding your first book'}
            </p>
            {!searchTerm && !selectedGenre && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="btn-glow inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                <span className="font-semibold">Add Your First Book</span>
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

'use client';

import { useState, useEffect } from 'react';
import { Book } from '@/lib/api';
import { X, Save, Sparkles } from 'lucide-react';

interface BookFormProps {
    book?: Book | null;
    onSubmit: (book: Omit<Book, 'id' | 'createdAt'>) => void;
    onClose: () => void;
    isLoading?: boolean;
}

export default function BookForm({ book, onSubmit, onClose, isLoading }: BookFormProps) {
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        genre: '',
        publicationYear: new Date().getFullYear(),
        description: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (book) {
            setFormData({
                title: book.title,
                author: book.author,
                genre: book.genre,
                publicationYear: book.publicationYear,
                description: book.description || '',
            });
        }
    }, [book]);

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!formData.author.trim()) {
            newErrors.author = 'Author is required';
        }

        if (!formData.genre.trim()) {
            newErrors.genre = 'Genre is required';
        }

        if (formData.publicationYear < 1000 || formData.publicationYear > new Date().getFullYear()) {
            newErrors.publicationYear = 'Please enter a valid year';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'publicationYear' ? parseInt(value) || 0 : value,
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="glass rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 animate-in zoom-in-95 duration-200">
                <div className="sticky top-0 glass border-b border-white/20 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            {book ? 'Edit Book' : 'Add New Book'}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                            Title *
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all ${errors.title ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-purple-500'
                                }`}
                            placeholder="Enter book title"
                        />
                        {errors.title && <p className="mt-2 text-sm text-red-600 flex items-center"><span className="mr-1">⚠</span>{errors.title}</p>}
                    </div>

                    <div>
                        <label htmlFor="author" className="block text-sm font-semibold text-gray-700 mb-2">
                            Author *
                        </label>
                        <input
                            type="text"
                            id="author"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all ${errors.author ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-purple-500'
                                }`}
                            placeholder="Enter author name"
                        />
                        {errors.author && <p className="mt-2 text-sm text-red-600 flex items-center"><span className="mr-1">⚠</span>{errors.author}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="genre" className="block text-sm font-semibold text-gray-700 mb-2">
                                Genre *
                            </label>
                            <select
                                id="genre"
                                name="genre"
                                value={formData.genre}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all ${errors.genre ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-purple-500'
                                    }`}
                            >
                                <option value="">Select genre</option>
                                <option value="Fiction">Fiction</option>
                                <option value="Non-Fiction">Non-Fiction</option>
                                <option value="Science Fiction">Science Fiction</option>
                                <option value="Fantasy">Fantasy</option>
                                <option value="Mystery">Mystery</option>
                                <option value="Thriller">Thriller</option>
                                <option value="Romance">Romance</option>
                                <option value="Horror">Horror</option>
                                <option value="Biography">Biography</option>
                                <option value="History">History</option>
                                <option value="Self-Help">Self-Help</option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.genre && <p className="mt-2 text-sm text-red-600 flex items-center"><span className="mr-1">⚠</span>{errors.genre}</p>}
                        </div>

                        <div>
                            <label htmlFor="publicationYear" className="block text-sm font-semibold text-gray-700 mb-2">
                                Publication Year *
                            </label>
                            <input
                                type="number"
                                id="publicationYear"
                                name="publicationYear"
                                value={formData.publicationYear}
                                onChange={handleChange}
                                className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all ${errors.publicationYear ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-purple-500'
                                    }`}
                                placeholder="2024"
                                min="1000"
                                max={new Date().getFullYear()}
                            />
                            {errors.publicationYear && (
                                <p className="mt-2 text-sm text-red-600 flex items-center"><span className="mr-1">⚠</span>{errors.publicationYear}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                            Description (optional)
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none"
                            placeholder="Enter book description"
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all font-semibold"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-glow flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    <span>Saving...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    <span>{book ? 'Update Book' : 'Add Book'}</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

'use client';

import { Book } from '@/lib/api';
import { Edit, Trash2, BookOpen } from 'lucide-react';

interface BookCardProps {
    book: Book;
    onEdit: (book: Book) => void;
    onDelete: (id: string) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
                            {book.title}
                        </h3>
                        <p className="text-sm text-gray-600">by {book.author}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Genre:</span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {book.genre}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Published:</span>
                    <span className="text-sm font-semibold text-gray-700">
                        {book.publicationYear}
                    </span>
                </div>
            </div>

            {book.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {book.description}
                </p>
            )}

            <div className="flex space-x-2 pt-4 border-t border-gray-200">
                <button
                    onClick={() => onEdit(book)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                </button>
                <button
                    onClick={() => onDelete(book.id)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                </button>
            </div>
        </div>
    );
}

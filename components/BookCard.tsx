'use client';

import { Book } from '@/lib/api';
import { Edit, Trash2, BookOpen, Calendar, Tag } from 'lucide-react';

interface BookCardProps {
    book: Book;
    onEdit: (book: Book) => void;
    onDelete: (id: string) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
    return (
        <div className="glass rounded-2xl p-6 card-hover border border-white/20">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 flex-1">
                    <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-3 rounded-xl shadow-lg">
                        <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 line-clamp-1 mb-1">
                            {book.title}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center">
                            <span className="font-medium">by</span>
                            <span className="ml-1 text-purple-600 font-semibold">{book.author}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl">
                    <div className="flex items-center space-x-2 text-gray-600">
                        <Tag className="w-4 h-4" />
                        <span className="text-sm font-medium">Genre</span>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md">
                        {book.genre}
                    </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                    <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">Published</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                        {book.publicationYear}
                    </span>
                </div>
            </div>

            {book.description && (
                <div className="mb-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">
                        {book.description}
                    </p>
                </div>
            )}

            <div className="flex space-x-2 pt-4 border-t border-gray-200">
                <button
                    onClick={() => onEdit(book)}
                    className="btn-glow flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                >
                    <Edit className="w-4 h-4" />
                    <span className="font-semibold">Edit</span>
                </button>
                <button
                    onClick={() => onDelete(book.id)}
                    className="btn-glow flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                >
                    <Trash2 className="w-4 h-4" />
                    <span className="font-semibold">Delete</span>
                </button>
            </div>
        </div>
    );
}

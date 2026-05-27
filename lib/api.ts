import axios from 'axios';

// Using MockAPI for the backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://6770e0e44b5b8b1b70e5e5e5.mockapi.io/api';

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Book {
    id: string;
    title: string;
    author: string;
    genre: string;
    publicationYear: number;
    description?: string;
    createdAt?: string;
}

// API functions
export const bookAPI = {
    // Get all books
    getAll: async (): Promise<Book[]> => {
        const response = await api.get('/books');
        return response.data;
    },

    // Get single book by ID
    getById: async (id: string): Promise<Book> => {
        const response = await api.get(`/books/${id}`);
        return response.data;
    },

    // Create new book
    create: async (book: Omit<Book, 'id' | 'createdAt'>): Promise<Book> => {
        const response = await api.post('/books', book);
        return response.data;
    },

    // Update book
    update: async (id: string, book: Partial<Book>): Promise<Book> => {
        const response = await api.put(`/books/${id}`, book);
        return response.data;
    },

    // Delete book
    delete: async (id: string): Promise<void> => {
        await api.delete(`/books/${id}`);
    },
};

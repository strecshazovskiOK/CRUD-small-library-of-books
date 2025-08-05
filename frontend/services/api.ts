import axios from 'axios';
import { Book, BookRequest } from '../types/book';
import { URLProcessRequest, URLProcessResponse } from '../types/url';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Book API endpoints
export const bookAPI = {
  getAll: async (): Promise<Book[]> => {
    const response = await api.get('/api/books');
    return response.data;
  },

  getById: async (id: number): Promise<Book> => {
    const response = await api.get(`/api/books/${id}`);
    return response.data;
  },

  create: async (book: BookRequest): Promise<Book> => {
    const response = await api.post('/api/books', book);
    return response.data;
  },

  update: async (id: number, book: BookRequest): Promise<Book> => {
    const response = await api.put(`/api/books/${id}`, book);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/books/${id}`);
  },
};

// URL Processing API endpoints
export const urlAPI = {
  process: async (request: URLProcessRequest): Promise<URLProcessResponse> => {
    const response = await api.post('/api/process-url', request);
    return response.data;
  },
};

export default api; 
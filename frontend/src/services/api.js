import axios from 'axios';
import { resolveDemoGetResponse } from '../data/demoCatalog';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ief_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    // If a static host (e.g. GitHub Pages without VITE_API_URL) returns HTML instead of JSON
    if (
      response.config?.method === 'get' &&
      typeof response.data === 'string' &&
      response.data.includes('<!doctype html')
    ) {
      const demo = resolveDemoGetResponse(response.config.url || '');
      if (demo) return { ...response, data: demo };
    }
    return response;
  },
  (error) => {
    const isStaticHost =
      !import.meta.env.VITE_API_URL &&
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('github.io');

    if (isStaticHost && error.config?.method === 'get') {
      const demo = resolveDemoGetResponse(error.config.url || '');
      if (demo) {
        return Promise.resolve({ data: demo, status: 200, config: error.config });
      }
    }

    if (error.response?.status === 401) {
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/register') {
        localStorage.removeItem('ief_token');
      }
    }
    return Promise.reject(error);
  }
);

export const formatINR = (amount) => {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default api;

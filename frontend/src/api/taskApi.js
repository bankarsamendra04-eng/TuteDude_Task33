import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extract a readable error message from an Axios error.
 */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.request) {
    return 'Cannot reach the server. Please make sure the backend is running.';
  }
  return error.message || fallback;
}

export async function getTasks(search = '') {
  const params = {};
  if (search.trim()) {
    params.search = search.trim();
  }
  const response = await api.get('/api/tasks', { params });
  return response.data;
}

export async function getTaskById(id) {
  const response = await api.get(`/api/tasks/${id}`);
  return response.data;
}

export async function createTask(taskData) {
  const response = await api.post('/api/tasks', taskData);
  return response.data;
}

export async function updateTask(id, updates) {
  const response = await api.patch(`/api/tasks/${id}`, updates);
  return response.data;
}

export async function deleteTask(id) {
  const response = await api.delete(`/api/tasks/${id}`);
  return response.data;
}

import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Fetch all tasks
export const fetchTasks = () => API.get('/tasks');

// Create a new task
export const createTask = (data) => API.post('/tasks', data);

// Update a task (title, description, dueDate)
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);

// Toggle completed status
export const toggleTask = (id) => API.patch(`/tasks/${id}/toggle`);

// Delete a task
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

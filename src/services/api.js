import axios from 'axios';

const API = axios.create({
  baseURL: 'https://career-backend-nfcb.onrender.com/api',
  headers: { 'Content-Type': 'application/json' },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getProfile = () => API.get('/users/profile');
export const getCareers = () => API.get('/careers');
export const getCareerById = (id) => API.get(`/careers/${id}`);
export const createCareer = (data) => API.post('/careers', data);
export const updateCareer = (id, data) => API.put(`/careers/${id}`, data);
export const deleteCareer = (id) => API.delete(`/careers/${id}`);
export const getResources = () => API.get('/resources');
export const createResource = (data) => API.post('/resources', data);
export const deleteResource = (id) => API.delete(`/resources/${id}`);
export const getQuizQuestions = () => API.get('/quiz');
export const createQuestion = (data) => API.post('/quiz', data);
export const submitQuiz = (answers) => API.post('/quiz/submit', { answers });
export const getDashboardStats = () => API.get('/dashboard');

export default API;
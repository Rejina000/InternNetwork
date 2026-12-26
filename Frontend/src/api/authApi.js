import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatically attach the JWT token to every request if present
apiClient.interceptors.request.use((config) => {
  const token =
    localStorage.getItem('token') || sessionStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function loginUser({ email, password }) {
  try {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Unable to sign in. Please check your credentials.';
    const err = new Error(message);
    err.response = error.response;
    throw err;
  }
}

export async function registerUser(payload) {
  try {
    const response = await apiClient.post('/auth/register', payload);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Unable to create account. Please check your details.';
    const err = new Error(message);
    err.response = error.response;
    throw err;
  }
}

// Fetch the currently authenticated user from the backend using the JWT token
export async function getCurrentUser() {
  const response = await apiClient.get('/auth/me');
  return response.data;
}

export default apiClient;
import axios from 'axios';

const baseURL = import.meta.env.VITE_BASE_API_URL || '/api/v1';

// Client for endpoints that require a logged-in user
const authApi = axios.create({ baseURL });

authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Tokens last an hour, so send the user back to login when theirs is rejected
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.assign('/login');
    }
    return Promise.reject(error);
  }
);

// Posts
export const fetchPosts = async () => {
  try {
    const response = await authApi.get('/posts');
    return response;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};
export const createPost = async (newPost) => {
  try {
    const response = await authApi.post('/posts', newPost);
    return response;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
};
export const deletePost = async (postId) => {
  try {
    const response = await authApi.delete(`/posts/${postId}`);
    return response;
  } catch (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
};

// Auth
export const createNewUser = async (data) => {
  try {
      const response = await axios.post(`${baseURL}/auth/register`, data);

      return response;
  } catch (error) {
      throw error;
  }
};
export const loginUser = async (data) => {
  try {
      const response = await axios.post(`${baseURL}/auth/login`, data);

      return response;
  } catch (error) {
      throw error;
  }
};
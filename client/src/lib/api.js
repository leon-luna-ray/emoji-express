import axios from 'axios';

const baseURL = import.meta.env.VITE_BASE_API_URL || '/api/v1';

// Client for endpoints that require a logged-in user
const authApi = axios.create({ baseURL });

// Logins last an hour, so send the user back to login when theirs has expired
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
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
export const updatePost = async (postId, changes) => {
  try {
    const response = await authApi.patch(`/posts/${postId}`, changes);
    return response;
  } catch (error) {
    console.error('Error updating post:', error);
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

// Favorites
export const fetchFavorites = async () => {
  try {
    const response = await authApi.get('/user/favorites');
    return response.data.favorites;
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw error;
  }
};
export const saveFavorites = async (favorites) => {
  try {
    const response = await authApi.put('/user/favorites', { favorites });
    return response.data.favorites;
  } catch (error) {
    console.error('Error saving favorites:', error);
    throw error;
  }
};

// Auth
// Uses plain axios: a 401 here only means nobody is logged in, so don't redirect
export const fetchCurrentUser = async () => {
  try {
    const response = await axios.get(`${baseURL}/auth/me`);
    return response.data.user;
  } catch (error) {
    if (error.response?.status === 401) return null;
    throw error;
  }
};
export const logOutUser = () => axios.post(`${baseURL}/auth/logout`);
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
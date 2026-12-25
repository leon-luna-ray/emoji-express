import axios from 'axios';
import type { Credentials, Mood, Post, PostChanges, Registration, User } from '@/types';

const baseURL = import.meta.env.VITE_BASE_API_URL || '/api/v1';

// Client for endpoints that require a logged-in user
const authApi = axios.create({ baseURL });

// Logins last an hour, so send the user back to login when theirs has expired.
// The login page explains why.
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      window.location.assign('/login?expired');
    }
    return Promise.reject(error);
  }
);

// Posts
export const fetchPosts = async () => {
  try {
    const response = await authApi.get<Post[]>('/posts');
    return response;
  } catch (error) {
    console.error('Error fetching posts:', error);
    throw error;
  }
};
export const createPost = async (newPost: Mood) => {
  try {
    const response = await authApi.post<Post>('/posts', newPost);
    return response;
  } catch (error) {
    console.error('Error creating post:', error);
    throw error;
  }
};
export const updatePost = async (postId: string, changes: PostChanges) => {
  try {
    const response = await authApi.patch<Post>(`/posts/${postId}`, changes);
    return response;
  } catch (error) {
    console.error('Error updating post:', error);
    throw error;
  }
};
export const deletePost = async (postId: string) => {
  try {
    const response = await authApi.delete<{ message: string }>(`/posts/${postId}`);
    return response;
  } catch (error) {
    console.error('Error deleting post:', error);
    throw error;
  }
};

// Favorites
export const fetchFavorites = async () => {
  try {
    const response = await authApi.get<{ favorites: string[] }>('/user/favorites');
    return response.data.favorites;
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw error;
  }
};
export const saveFavorites = async (favorites: string[]) => {
  try {
    const response = await authApi.put<{ favorites: string[] }>('/user/favorites', { favorites });
    return response.data.favorites;
  } catch (error) {
    console.error('Error saving favorites:', error);
    throw error;
  }
};

// The server's own message, when there is one
export const getErrorMessage = (error: unknown): string | undefined =>
  axios.isAxiosError<{ error?: string }>(error) ? error.response?.data?.error : undefined;

// Auth
// Uses plain axios: a 401 here only means nobody is logged in, so don't redirect
export const fetchCurrentUser = async () => {
  try {
    const response = await axios.get<{ user: User }>(`${baseURL}/auth/me`);
    return response.data.user;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) return null;
    throw error;
  }
};
export const logOutUser = () => axios.post(`${baseURL}/auth/logout`);
export const createNewUser = async (data: Registration) => {
  try {
      const response = await axios.post<{ message: string }>(`${baseURL}/auth/register`, data);

      return response;
  } catch (error) {
      throw error;
  }
};
export const loginUser = async (data: Credentials) => {
  try {
      const response = await axios.post<{ user: User }>(`${baseURL}/auth/login`, data);

      return response;
  } catch (error) {
      throw error;
  }
};
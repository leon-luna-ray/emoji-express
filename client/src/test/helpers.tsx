import React from 'react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import Dashboard from '@/pages/Dashboard';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import type { Post } from '@/types';

export const createPost = (changes: Partial<Post> = {}): Post => ({
  _id: 'post-1',
  userId: 'user-1',
  createdAt: new Date().toISOString(),
  name: 'calm',
  type: 'happy',
  emoji: '😌',
  tags: [],
  ...changes,
});

// Tests that use this mock '@/lib/api', so no requests are sent
export const renderPage = (path: string) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
  return userEvent.setup();
};

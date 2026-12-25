import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser, logOutUser } from '@/lib/api';
import type { User } from '@/types';

interface AuthContextValue {
  logIn: (user: User) => void;
  logOut: () => Promise<void>;
  isLoggedIn: boolean;
  isLoading: boolean;
  user: User | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// The login token is in an httpOnly cookie that scripts can't read,
// so the server is asked who is logged in.
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setLoading] = useState(true);

  const logIn = (user: User) => setUser(user);

  const logOut = async () => {
    if (!confirm("Are you sure you want to log out?")) return;

    try {
      await logOutUser();
    } catch (error) {
      console.error('Error logging out:', error instanceof Error ? error.message : error);
      alert('Could not log out, please try again');
      return;
    }

    setUser(null);
    navigate('/login');
  };

  useEffect(() => {
    // Left behind by versions that kept the token here
    localStorage.removeItem('token');

    fetchCurrentUser()
      .then((currentUser) => {
        // Don't undo a login that finished while this was loading
        if (currentUser) setUser(currentUser);
      })
      .catch((error) => console.error('Error loading user:', error instanceof Error ? error.message : error))
      .finally(() => setLoading(false));
  }, []);

  const authContextValue: AuthContextValue = {
    logIn,
    logOut,
    isLoggedIn: !!user,
    isLoading,
    user,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

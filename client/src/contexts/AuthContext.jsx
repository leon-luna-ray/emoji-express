import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser, logOutUser } from '../lib/api';

const AuthContext = createContext();

// The login token is in an httpOnly cookie that scripts can't read,
// so the server is asked who is logged in.
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(true);

  const logIn = (user) => setUser(user);

  const logOut = async () => {
    if (!confirm("Are you sure you want to log out?")) return;

    try {
      await logOutUser();
    } catch (error) {
      console.error('Error logging out:', error.message);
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
      .catch((error) => console.error('Error loading user:', error.message))
      .finally(() => setLoading(false));
  }, []);

  const authContextValue = {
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
  return useContext(AuthContext);
};

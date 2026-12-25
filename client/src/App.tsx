import React from 'react';
import { Routes, Route } from "react-router-dom"
import { ReactLenis } from 'lenis/react'

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';

import '@/styles/index.css'

// Higher is lighter: 1 is no smoothing, Lenis' default is 0.1.
// Turned off for anyone who prefers reduced motion.
const scrollOptions = { lerp: 0.18, allowNestedScroll: true };

const App = () => {

  return (
    <AuthProvider>
      <ReactLenis root options={scrollOptions} />
      <div id="react-app" className='relative min-h-screen flex justify-between flex-col'>
        <div className='flex flex-col lg:gap-[1rem]'>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;

import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from "react-router-dom"
import { ReactLenis } from 'lenis/react'

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';
import Signup from '@/pages/Signup';

import '@/styles/index.css'

// Higher is lighter: 1 is no smoothing, Lenis' default is 0.1.
// Turned off for anyone who prefers reduced motion.
const scrollOptions = { lerp: 0.18, allowNestedScroll: true };

const App = () => {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const lastPathname = useRef(pathname);

  // Without this, keyboard and screen reader users are left on a link that is gone
  useEffect(() => {
    if (lastPathname.current === pathname) return;
    lastPathname.current = pathname;
    main.current?.focus();
  }, [pathname]);

  return (
    <AuthProvider>
      <ReactLenis root options={scrollOptions} />
      <div id="react-app" className='relative min-h-screen flex justify-between flex-col'>
        <a href='#main' className='btn yellow skip-link'>Skip to content</a>
        <div className='flex flex-col lg:gap-[1rem]'>
          <Header />
          <main id='main' ref={main} tabIndex={-1}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="login" element={<Login />} />
              <Route path="signup" element={<Signup />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;

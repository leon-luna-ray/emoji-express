import React from 'react'
import { Link, useLocation } from "react-router-dom";
import { useAuth } from '@/contexts/AuthContext';

const Header = () => {
  const { isLoggedIn, logOut, user } = useAuth();
  const location = useLocation();

  return (
    <header className='w-full'>
      <div className='bg-black'>
        <div className='widget-padding flex justify-between items-center gap-[1rem]'>
          <Link to='/' className='logo-text shrink-0'>
            <p>Emoji</p>
            <p>Express</p>
          </Link>
          <nav className='min-w-0 flex max-md:flex-col max-md:items-end gap-[0.5rem] items-center'>
            {!!user?.email &&
              <p className='text-yellow font-[500] text-end wrap-anywhere'>{user.email}</p>
            }
            {!!isLoggedIn &&
              <button onClick={logOut} className='btn red'>Logout</button>
            }
            {!isLoggedIn && location.pathname !== '/login' &&
              <Link to='/login' className='btn green'>
                Login
              </Link>
            }
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
import React from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Page not found');

  return (
    <div className='w-full max-w-[30rem] mx-auto px-[0.875rem] py-[2rem] md:py-[3rem] text-black'>
      <section className='panel'>
        <div className='panel-header bg-hot-pink'>
          <h1 className='label-text-1'>Page not found</h1>
        </div>
        <div className='panel-body items-center text-center md:p-[2rem]!'>
          <span aria-hidden='true' className='text-[5.5rem] leading-[110%]'>🤔</span>
          <p>There is nothing at this address. The link may be wrong or out of date.</p>
          <Link to='/' className='btn yellow link-btn'>Go to the home page</Link>
        </div>
      </section>
    </div>
  );
};

export default NotFound;

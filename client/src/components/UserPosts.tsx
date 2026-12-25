import React, { useState } from 'react';
import type { Post } from '@/types';
import { getFeeling } from '@/lib/feelings';
import { formatDateAndTime } from '@/lib/formatDate';

const PAGE_SIZE = 10;

// Stacked on small screens, columns on larger ones
const columns = 'lg:grid lg:grid-cols-[10rem_minmax(0,1.2fr)_8rem_minmax(0,2fr)_3rem] lg:gap-[1rem] lg:items-center';

interface UserPostsProps {
  posts: Post[];
  deletePost: (postId: string) => void;
}

const UserPosts = ({ posts, deletePost }: UserPostsProps) => {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const shownPosts = posts.slice(0, limit);

  return (
    <>
      <div>
        <div aria-hidden='true' className={`hidden ${columns} label-text-3 border-b-[2px] border-black pb-[0.5rem]`}>
          <span>When</span>
          <span>Mood</span>
          <span>Feeling</span>
          <span>Note</span>
        </div>
        <ul role='list'>
          {shownPosts.map((post) => {
            const { date, time } = formatDateAndTime(post.createdAt);
            const feeling = getFeeling(post);

            return (
              <li key={post._id} className={`relative border-b-[2px] border-black py-[0.625rem] max-lg:pr-[3.25rem] flex flex-wrap items-center gap-x-[0.625rem] gap-y-[0.25rem] ${columns}`}>
                <p className='font-tertiary text-[0.875rem] leading-[130%] max-lg:order-2 max-lg:w-full'>
                  {date}<span className='lg:hidden'>, </span><span className='lg:block'>{time}</span>
                </p>
                <p className='flex items-center gap-[0.625rem] font-bold max-lg:w-full'>
                  <span aria-hidden='true' className='text-[1.75rem] leading-[120%]'>{post.emoji}</span>
                  <span className='break-words min-w-0'>{post.name}</span>
                </p>
                <p className='max-lg:order-3'>
                  <span className={`label-text-3 inline-block px-[0.5rem] py-[0.125rem] ${feeling.bg}`}>{feeling.label}</span>
                </p>
                <p className='text-[0.875rem] break-words min-w-0 max-lg:order-4 max-lg:w-full'>
                  {post.note}
                </p>
                <button
                  type='button'
                  aria-label={`Delete ${post.name}, ${date} ${time}`}
                  className='w-[2.75rem] h-[2.75rem] flex items-center justify-center border-0 bg-transparent hover:bg-black hover:text-white max-lg:absolute max-lg:right-0 max-lg:top-[0.5rem]'
                  onClick={() => deletePost(post._id)}
                >
                  <svg aria-hidden='true' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
                    <path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13' />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className='flex items-center gap-[0.75rem] font-tertiary text-[0.875rem]'>
        <span>Showing {shownPosts.length} of {posts.length}</span>
        {posts.length > limit &&
          <button type='button' className='btn plain' onClick={() => setLimit(limit + PAGE_SIZE)}>Show more</button>
        }
      </div>
    </>
  );
};

export default UserPosts;

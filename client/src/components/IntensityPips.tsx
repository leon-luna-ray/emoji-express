import React from 'react';
import type { Post } from '@/types';
import { getFeeling } from '@/lib/feelings';

const LEVELS = [1, 2, 3, 4, 5];

interface IntensityPipsProps {
  post: Post;
}

const IntensityPips = ({ post }: IntensityPipsProps) => {
  const { intensity } = post;
  if (!intensity) {
    return <span className='font-tertiary text-[0.875rem]'>Not set</span>;
  }

  return (
    <span role='img' aria-label={`Intensity ${intensity} of 5`} className='flex gap-[3px]'>
      {LEVELS.map((level) => (
        <span
          key={level}
          className={`w-[12px] h-[12px] border-black border-[1.5px] ${level <= intensity ? getFeeling(post).bg : 'bg-white'}`}
        />
      ))}
    </span>
  );
};

export default IntensityPips;

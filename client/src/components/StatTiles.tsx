import React from 'react';
import type { Feeling } from '@/types';

interface StatTilesProps {
  /** Null until the moods have loaded */
  streak: number | null;
  topFeeling: Feeling | null;
}

const StatTiles = ({ streak, topFeeling }: StatTilesProps) => {
  const tiles = [
    { label: 'day streak', value: streak ?? '–', style: 'bg-hot-pink rotate-[-1deg]' },
    {
      label: 'most felt',
      value: topFeeling ? <><span aria-hidden='true'>{topFeeling.emoji}</span><span className='max-md:sr-only'> {topFeeling.label}</span></> : '–',
      style: 'bg-chartreuse rotate-[1deg]',
    },
  ];

  return (
    <div className='flex gap-[0.5rem] md:gap-[1rem]'>
      {tiles.map(({ label, value, style }) => (
        <div key={label} className={`stat-tile ${style}`}>
          <p className='text-[1.625rem] md:text-[2.25rem] leading-[110%] font-[800]'>{value}</p>
          <p className='font-tertiary font-[600] text-[0.75rem] md:text-[0.875rem]'>{label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatTiles;

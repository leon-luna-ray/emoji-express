import React from 'react';
import type { FeelingCount } from '@/types';

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 1.2;

interface FeelingDonutProps {
  counts: FeelingCount[];
  total: number;
}

const FeelingDonut = ({ counts, total }: FeelingDonutProps) => {
  let offset = 0;
  const slices = counts.filter(({ count }) => count > 0).map((feeling) => {
    const length = feeling.share * CIRCUMFERENCE;
    const slice = { ...feeling, length: Math.max(0.5, length - (feeling.share < 1 ? GAP : 0)), offset };
    offset += length;
    return slice;
  });

  return (
    <div className='my-auto flex flex-wrap items-center gap-[1.25rem]'>
      <div className='relative w-[11.5rem] h-[11.5rem] shrink-0'>
        <svg viewBox='0 0 100 100' aria-hidden='true' className='w-full h-full -rotate-90' fill='none'>
          <circle cx='50' cy='50' r={RADIUS} strokeWidth='20' className='stroke-black' />
          {slices.map(({ id, stroke, length, offset }) => (
            <circle
              key={id}
              cx='50'
              cy='50'
              r={RADIUS}
              strokeWidth='16'
              strokeDasharray={`${length} ${CIRCUMFERENCE}`}
              strokeDashoffset={-offset}
              className={stroke}
            />
          ))}
        </svg>
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <span className='text-[2rem] leading-[100%] font-bold'>{total}</span>
          <span className='font-tertiary text-[0.8125rem]'>{total === 1 ? 'mood' : 'moods'}</span>
        </div>
      </div>
      <ul role='list' className='flex-[1_1_10rem] flex flex-col gap-[0.375rem] font-tertiary font-[600] text-[0.875rem]'>
        {counts.map(({ id, label, bg, share }) => (
          <li key={id} className='flex items-center gap-[0.5rem]'>
            <span className={`w-[14px] h-[14px] border-black border-[2px] ${bg}`} />
            <span className='flex-1'>{label}</span>
            <span>{Math.round(share * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeelingDonut;

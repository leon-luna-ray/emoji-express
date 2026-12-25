import React from 'react';
import type { FeelingCount, FeelingFilter } from '@/types';

interface FeelingBarsProps {
  counts: FeelingCount[];
  selected: FeelingFilter;
  onSelect: (id: FeelingFilter) => void;
}

// Tapping a bar filters the page by that feeling
const FeelingBars = ({ counts, selected, onSelect }: FeelingBarsProps) => {
  const max = Math.max(1, ...counts.map(({ count }) => count));

  return (
    <div className='flex flex-col'>
      {counts.map(({ id, label, emoji, bg, count }) => (
        <button
          key={id}
          type='button'
          aria-pressed={id === selected}
          className={`grid grid-cols-[1.75rem_5.75rem_minmax(0,1fr)_2.25rem] gap-[0.5rem] items-center min-h-[2.75rem] border-0 bg-transparent p-0 text-left text-black ${selected !== 'all' && id !== selected ? 'opacity-60' : ''}`}
          onClick={() => onSelect(id === selected ? 'all' : id)}
        >
          <span aria-hidden='true' className='text-[1.375rem]'>{emoji}</span>
          <span className='font-tertiary font-[600] text-[0.875rem]'>{label}</span>
          <span className='block h-[1.375rem]'>
            {count > 0 &&
              <span className={`block h-full min-w-[6px] border-black border-[2px] ${bg}`} style={{ width: `${(count / max) * 100}%` }} />
            }
          </span>
          <span className='font-tertiary font-bold text-right'>{count}<span className='sr-only'> {count === 1 ? 'mood' : 'moods'}. Filter by this feeling</span></span>
        </button>
      ))}
    </div>
  );
};

export default FeelingBars;

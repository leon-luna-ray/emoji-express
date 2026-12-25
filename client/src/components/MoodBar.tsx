import React from 'react';
import type { Mood } from '@/types';

interface MoodBarProps {
  currentEmoji?: Mood | null;
}

const MoodBar = ({ currentEmoji }: MoodBarProps) => {
  return currentEmoji ? (
    <div className='text-center'>
      <h1>
        Today I feel {currentEmoji.name} {currentEmoji.emoji}
      </h1>
    </div>
  ) : (
    <div className='text-center'>
      <h1>Today I feel...</h1>
    </div>
  );
};

export default MoodBar;

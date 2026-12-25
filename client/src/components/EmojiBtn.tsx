import React from 'react';
import type { Mood } from '@/types';
import { getFeeling } from '@/lib/feelings';

interface EmojiBtnProps {
  emoji: Mood;
  variant: 'tilted' | 'compact';
  onSelect: (emoji: Mood) => void;
}

// `variant` is an extra emoji-card class: tilted or compact
const EmojiBtn = ({ emoji, variant, onSelect }: EmojiBtnProps) => (
  <button
    type='button'
    aria-label={`Log ${emoji.name}`}
    className={`emoji-card ${variant} ${getFeeling(emoji).bg}`}
    onClick={() => onSelect(emoji)}
  >
    <span className='emoji'>{emoji.emoji}</span>
    <span className='emoji-name'>{emoji.name}</span>
  </button>
);

export default EmojiBtn;

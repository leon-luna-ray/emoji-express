import React from 'react';
import { getFeeling } from '@/lib/feelings';

// `variant` is an extra emoji-card class: tilted or compact
const EmojiBtn = ({ emoji, variant, onSelect }) => (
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

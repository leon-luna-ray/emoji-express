import React, { useEffect, useRef, useState } from 'react';
import type { Post, PostChanges } from '@/types';
import { formatDateAndTime } from '@/lib/formatDate';

const NOTE_MAX_LENGTH = 280;
const NOTE_SAVE_DELAY = 800;

interface JustLoggedProps {
  post: Post;
  isFavorite: boolean;
  onUpdate: (postId: string, changes: PostChanges) => void;
  onDelete: (postId: string) => void;
  onToggleFavorite: (name: string) => void;
}

// Give this the post's id as its key, so the note starts fresh for each post
const JustLogged = ({ post, isFavorite, onUpdate, onDelete, onToggleFavorite }: JustLoggedProps) => {
  const [note, setNote] = useState(post.note ?? '');
  const savedNote = useRef(note);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const { date, time } = formatDateAndTime(post.createdAt);

  const saveNote = (value: string) => {
    clearTimeout(timer.current);
    if (value === savedNote.current) return;
    savedNote.current = value;
    onUpdate(post._id, { note: value });
  };

  // Saves once typing pauses, or straight away when leaving the field
  const changeNote = (value: string) => {
    setNote(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => saveNote(value), NOTE_SAVE_DELAY);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // One row when there is room, stacked when there isn't
  return (
    <div className='flex flex-wrap items-end gap-[1rem]'>
      <div className='flex items-center gap-[1rem] max-md:w-full'>
        <span aria-hidden='true' className='text-[3.25rem] leading-[100%]'>{post.emoji}</span>
        <div>
          <p className='text-[1.25rem] font-bold'>Saved: {post.name}</p>
          <p className='font-tertiary text-[0.875rem]'>{date}, {time}</p>
        </div>
      </div>

      <div className='flex-1 min-w-[min(16rem,100%)]'>
        <label htmlFor='mood-note' className='block label-text-3'>Note (optional)</label>
        <input
          type='text'
          id='mood-note'
          placeholder='What happened?'
          maxLength={NOTE_MAX_LENGTH}
          value={note}
          onChange={(e) => changeNote(e.target.value)}
          onBlur={() => saveNote(note)}
          className='mt-1 p-2 w-full border-regular bg-white'
        />
      </div>

      <div className='flex flex-wrap gap-[0.5rem]'>
        <button type='button' className='btn green' onClick={() => onToggleFavorite(post.name)}>
          {isFavorite ? 'Remove favorite' : 'Add to favorites'}
        </button>
        <button type='button' className='btn red' onClick={() => onDelete(post._id)}>Delete</button>
      </div>
    </div>
  );
};

export default JustLogged;

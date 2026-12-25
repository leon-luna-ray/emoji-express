import React, { useState } from 'react';
import type { FeelingFilter, Mood, Option } from '@/types';
import emojis from '@/lib/emojis';
import feelings, { getFeeling } from '@/lib/feelings';
import EmojiBtn from './EmojiBtn';
import FilterButtons from './FilterButtons';
import Panel from './Panel';

const feelingOrder = feelings.map((feeling) => feeling.id);

// Similar moods sit together
const sortedEmojis = [...emojis].sort(
  (a, b) => feelingOrder.indexOf(getFeeling(a).id) - feelingOrder.indexOf(getFeeling(b).id)
);

const groups: Option<FeelingFilter>[] = [{ id: 'all', label: 'All' }, ...feelings];

interface EmojiGridProps {
  favorites: string[];
  isExpanded: boolean;
  setExpanded: (isExpanded: boolean) => void;
  onSelect: (emoji: Mood) => void;
}

// Expanding shows every mood. On desktop the Dashboard also widens the panel.
const EmojiGrid = ({ favorites, isExpanded, setExpanded, onSelect }: EmojiGridProps) => {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState<FeelingFilter>('all');

  const query = search.trim().toLowerCase();
  const favoriteEmojis = favorites
    .map((name) => emojis.find((emoji) => emoji.name === name))
    .filter((emoji) => emoji !== undefined);

  // Searching always looks through every mood
  const showAll = isExpanded || !!query;
  const matches = sortedEmojis.filter((emoji) => {
    const feeling = getFeeling(emoji);
    if (query) {
      return [emoji.name, emoji.secondary, feeling.label.toLowerCase()].some((text) => text.includes(query));
    }
    return group === 'all' || feeling.id === group;
  });

  const resultCount = `${matches.length} ${matches.length === 1 ? 'mood' : 'moods'} found`;

  const toggleExpanded = () => {
    setExpanded(!isExpanded);
    setGroup('all');
  };

  return (
    <Panel
      title='How do you feel?'
      color='bg-electric-blue'
      action={
        <button
          type='button'
          aria-label={isExpanded ? 'Shrink mood panel' : 'Expand mood panel'}
          title={isExpanded ? 'Shrink' : 'Expand'}
          className='btn plain px-[0.5rem]! my-[-0.375rem] max-lg:hidden!'
          onClick={toggleExpanded}
        >
          <svg aria-hidden='true' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className='block'>
            <path d={isExpanded ? 'M20 10h-6V4M14 10l7-7M4 14h6v6M10 14l-7 7' : 'M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7'} />
          </svg>
        </button>
      }
    >
      <div>
        <label htmlFor='mood-search' className='block label-text-3'>Find a mood</label>
        <input
          type='search'
          id='mood-search'
          placeholder='Try calm or tired'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='mt-1 p-2 w-full border-regular bg-white'
        />
        <p role='status' className='sr-only'>{query ? resultCount : ''}</p>
      </div>

      {!query &&
        <div className='flex-col-05'>
          <h3 className='label-text-3'>Favorites</h3>
          {favoriteEmojis.length ?
            <div className='grid grid-cols-3 sm:max-lg:grid-cols-6 lg:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-[0.5rem] md:gap-[0.875rem] md:py-[0.25rem]'>
              {favoriteEmojis.map((emoji) => (
                <EmojiBtn key={emoji.name} emoji={emoji} variant='tilted' onSelect={onSelect} />
              ))}
            </div> :
            <p>No favorites yet. Log a mood, then add it to your favorites.</p>
          }
        </div>
      }

      {/* Slides open. The negative margin hides the panel's gap while closed.
          The 5px paddings leave room for focus outlines. */}
      <div
        inert={!showAll}
        className={`grid mt-[-1rem] motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 ease-in-out ${showAll ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className='min-h-0 overflow-hidden px-[5px] mx-[-5px]'>
          <div className='flex-col-1 pt-[1rem] pb-[5px]'>
            {!query &&
              <FilterButtons label='Mood group' options={groups} selected={group} onSelect={setGroup} />
            }
            {matches.length ?
              <div
                className={`grid grid-cols-3 sm:max-lg:grid-cols-6 lg:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] auto-rows-max gap-[0.5rem] p-[5px] m-[-5px] max-h-[20rem] overflow-y-auto ${isExpanded ? 'lg:max-h-none lg:overflow-visible' : ''}`}
              >
                {matches.map((emoji) => (
                  <EmojiBtn key={emoji.name} emoji={emoji} variant='compact' onSelect={onSelect} />
                ))}
              </div> :
              <p>No mood matches. Try another word.</p>
            }
          </div>
        </div>
      </div>

      {!query &&
        <button type='button' className='btn yellow w-full' aria-expanded={isExpanded} onClick={toggleExpanded}>
          {isExpanded ? 'Show favorites only' : `Show all ${emojis.length} moods`}
        </button>
      }
    </Panel>
  );
};

export default EmojiGrid;

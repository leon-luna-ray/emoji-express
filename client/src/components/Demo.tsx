import React, { useMemo, useRef, useState, type RefObject } from 'react';
import type { FeelingFilter, Mood, Post, PostChanges } from '@/types';
import { createDemoPost, createDemoPosts, DEMO_FAVORITES } from '@/lib/demoPosts';
import { countFeelings, filterByFeeling, getStreak } from '@/lib/stats';
import { useStatusMessage } from '@/hooks/useStatusMessage';

import EmojiGrid from './EmojiGrid';
import JustLogged from './JustLogged';
import Panel from './Panel';
import StatTiles from './StatTiles';
import UserPosts from './UserPosts';
import FeelingBars from './charts/FeelingBars';

// The dashboard's own components on sample data. Everything stays in memory:
// nothing is sent to the server, and a refresh starts over.
const Demo = () => {
  const [posts, setPosts] = useState<Post[]>(() => createDemoPosts()); // newest first
  const [favorites, setFavorites] = useState<string[]>(DEMO_FAVORITES);
  const [loggedId, setLoggedId] = useState<string | null>(null);
  const [feeling, setFeeling] = useState<FeelingFilter>('all');
  const [isExpanded, setExpanded] = useState(false);
  const { statusMessage, announce } = useStatusMessage();

  // Focused when the button that was used goes away
  const loggedTitle = useRef<HTMLHeadingElement>(null);
  const historyTitle = useRef<HTMLHeadingElement>(null);

  // Methods
  const logMood = (mood: Mood) => {
    const post = createDemoPost(mood, new Date());
    setPosts((current) => [post, ...current]);
    setLoggedId(post._id);
    announce(`${post.name} logged`);
  };

  const updateDetails = (postId: string, changes: PostChanges) =>
    setPosts((current) =>
      current.map((post) => (post._id === postId ? { ...post, ...changes } : post))
    );

  const deletePost = (postId: string, title: RefObject<HTMLHeadingElement | null>) => {
    setPosts((current) => current.filter((post) => post._id !== postId));
    announce('Mood deleted');
    title.current?.focus();
  };

  const changeFeeling = (newFeeling: FeelingFilter) => {
    setFeeling(newFeeling);
    announce(`Moods in history: ${filterByFeeling(posts, newFeeling).length}`);
  };

  const showAll = () => {
    changeFeeling('all');
    historyTitle.current?.focus();
  };

  const toggleFavorite = (name: string) =>
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((favorite) => favorite !== name)
        : [...current, name]
    );

  // Derived
  const { counts, shown, streak } = useMemo(() => ({
    counts: countFeelings(posts),
    shown: filterByFeeling(posts, feeling),
    streak: getStreak(posts),
  }), [posts, feeling]);

  const justLogged = posts.find((post) => post._id === loggedId);

  return (
    <div className='flex flex-col gap-[0.875rem] md:gap-[1.25rem]'>
      {statusMessage}

      <div className={`grid items-start gap-[0.875rem] md:gap-[1.25rem] motion-safe:transition-[grid-template-columns] motion-safe:duration-500 ease-in-out ${isExpanded ? 'moods-expanded lg:grid-cols-[50%_minmax(0,1fr)]' : 'lg:grid-cols-[22.5rem_minmax(0,1fr)]'}`}>
        <EmojiGrid favorites={favorites} isExpanded={isExpanded} setExpanded={setExpanded} onSelect={logMood} />

        <div className='flex flex-col gap-[0.875rem] md:gap-[1.25rem] min-w-0'>
          <Panel titleRef={loggedTitle} title='Just logged' color='bg-cyan'>
            {justLogged ?
              <JustLogged
                key={justLogged._id}
                post={justLogged}
                isFavorite={favorites.includes(justLogged.name)}
                onUpdate={updateDetails}
                onDelete={(postId) => deletePost(postId, loggedTitle)}
                onToggleFavorite={toggleFavorite}
              /> :
              <p>Tap a mood to see it here, then add a note.</p>
            }
          </Panel>
          <StatTiles streak={streak} topFeeling={posts.length ? counts[0] : null} />
          <Panel title='Moods by feeling' color='bg-purple'>
            <FeelingBars counts={counts} selected={feeling} onSelect={changeFeeling} />
          </Panel>
        </div>
      </div>

      <Panel
        titleRef={historyTitle}
        title='History'
        color='bg-orange'
        action={feeling !== 'all' &&
          <button type='button' className='btn plain small my-[-0.375rem]' onClick={showAll}>Show all</button>
        }
      >
        {shown.length ?
          <UserPosts key={feeling} posts={shown} deletePost={(postId) => deletePost(postId, historyTitle)} /> :
          <p>{posts.length ? 'No moods with this feeling yet.' : 'Your moods will show up here.'}</p>
        }
      </Panel>
    </div>
  );
};

export default Demo;

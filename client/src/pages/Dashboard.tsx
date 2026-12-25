import React, { useState, useEffect, useMemo, useRef, type RefObject } from 'react';
import { useNavigate } from 'react-router-dom'
import {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
  fetchFavorites,
  saveFavorites,
} from '@/lib/api'
import {
  filterByRange,
  filterByFeeling,
  countFeelings,
  getStreak,
} from '@/lib/stats';
import { useAuth } from '@/contexts/AuthContext'
import { useLocalStorage } from '@/hooks/useStorage';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useStatusMessage } from '@/hooks/useStatusMessage';
import type { FeelingFilter, Mood, Option, Post, PostChanges, RangeId } from '@/types';

import EmojiGrid from '@/components/EmojiGrid';
import Filters from '@/components/Filters';
import JustLogged from '@/components/JustLogged';
import Panel from '@/components/Panel';
import StatTiles from '@/components/StatTiles';
import Tabs from '@/components/Tabs';
import UserPosts from '@/components/UserPosts';
import FeelingBars from '@/components/charts/FeelingBars';
import FeelingDonut from '@/components/charts/FeelingDonut';

type TabId = 'log' | 'history' | 'stats';

const TABS: Option<TabId>[] = [
  { id: 'log', label: 'Log' },
  { id: 'history', label: 'History' },
  { id: 'stats', label: 'Stats' },
];

const Dashboard = () => {
  const navigate = useNavigate();
  usePageTitle('Dashboard');

  // State
  const { user, isLoading } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]); // newest first
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loggedId, setLoggedId] = useState<string | null>(null);
  const [range, setRange] = useState<RangeId>('30');
  const [feeling, setFeeling] = useState<FeelingFilter>('all');
  const [tab, setTab] = useState<TabId>('log');
  const [isExpanded, setExpanded] = useLocalStorage('moodsExpanded', false);
  const [errorMessage, setErrorMessage] = useState('');
  const { statusMessage, announce } = useStatusMessage();

  // Focused when the button that was used goes away
  const loggedTitle = useRef<HTMLHeadingElement>(null);
  const historyTitle = useRef<HTMLHeadingElement>(null);

  // Changes are sent one at a time, so quick taps are saved in order
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const enqueue = (save: () => Promise<void>) => {
    saveQueue.current = saveQueue.current.then(save);
    return saveQueue.current;
  };

  // Methods
  const fetchUserPosts = async () => {
    try {
      const result = await fetchPosts();
      setPosts(result.data);
      setLoadState('loaded');
    } catch (error) {
      setLoadState((current) => (current === 'loading' ? 'failed' : current));
      setErrorMessage('Could not load your moods. Please refresh the page.');
    }
  };

  const fetchUserFavorites = async () => {
    try {
      setFavorites(await fetchFavorites());
    } catch (error) {
      setErrorMessage('Could not load your favorites. Please refresh the page.');
    }
  };

  const savePost = async ({ name, secondary, type, level, emoji }: Mood) => {
    setErrorMessage('');
    try {
      const { data } = await createPost({ name, secondary, type, level, emoji });
      setPosts((current) => [data, ...current]);
      setLoggedId(data._id);
      announce(`${data.name} logged`);
    } catch (error) {
      setErrorMessage(`Could not save "${name}". Please try again.`);
    }
  };

  // Shown right away. If saving fails, the saved version is loaded again.
  const updateDetails = (postId: string, changes: PostChanges) => {
    setErrorMessage('');
    setPosts((current) =>
      current.map((post) => (post._id === postId ? { ...post, ...changes } : post))
    );
    enqueue(async () => {
      try {
        await updatePost(postId, changes);
      } catch (error) {
        await fetchUserPosts();
        setErrorMessage('Could not save your changes. Please try again.');
      }
    });
  };

  const deleteUserPost = async (postId: string, title: RefObject<HTMLHeadingElement | null>) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    setErrorMessage('');
    try {
      await deletePost(postId);
      setPosts((current) => current.filter((post) => post._id !== postId));
      announce('Mood deleted');
      title.current?.focus();
    } catch (error) {
      setErrorMessage('Could not delete the mood. Please try again.');
    }
  };

  const toggleFavorite = (name: string) => {
    const newFavorites = favorites.includes(name)
      ? favorites.filter((favorite) => favorite !== name)
      : [...favorites, name];

    setErrorMessage('');
    setFavorites(newFavorites);
    enqueue(async () => {
      try {
        await saveFavorites(newFavorites);
      } catch (error) {
        await fetchUserFavorites();
        setErrorMessage('Could not save your favorites. Please try again.');
      }
    });
  };

  const changeFilters = (newRange: RangeId, newFeeling: FeelingFilter) => {
    setRange(newRange);
    setFeeling(newFeeling);
    announce(`Moods in history: ${filterByFeeling(filterByRange(posts, newRange), newFeeling).length}`);
  };
  const changeRange = (newRange: RangeId) => changeFilters(newRange, feeling);
  const changeFeeling = (newFeeling: FeelingFilter) => changeFilters(range, newFeeling);

  // Derived
  const stats = useMemo(() => {
    const inRange = filterByRange(posts, range);
    const shown = filterByFeeling(inRange, feeling);
    const counts = countFeelings(inRange);

    return {
      shown,
      counts,
      total: inRange.length,
      streak: getStreak(posts),
      topFeeling: inRange.length ? counts[0] : null,
    };
  }, [posts, range, feeling]);

  // The mood just logged, or the newest one after a page load
  const justLogged = posts.find((post) => post._id === loggedId);
  const latestPost: Post | undefined = justLogged ?? posts[0];

  // Shown in place of moods until there are some, so nobody thinks theirs are gone
  const isWaiting = loadState !== 'loaded' && !posts.length;
  const waitingText = loadState === 'failed' ? 'Your moods could not be loaded.' : 'Loading your moods...';

  // Lifecycle
  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [isLoading, user]);

  useEffect(() => {
    if (user?.id) {
      fetchUserPosts();
      fetchUserFavorites();
    }
  }, [user?.id]);

  if (!user) {
    return null;
  }

  const showOn = (...tabs: TabId[]) => (tabs.includes(tab) ? '' : 'max-md:hidden');

  return (
    <div className='flex flex-col gap-[0.875rem] md:gap-[1.25rem] p-[0.875rem] md:p-[1.25rem]'>
      <h1 className='sr-only'>Dashboard</h1>
      {statusMessage}
      <Tabs tabs={TABS} selected={tab} onSelect={setTab} />

      {errorMessage &&
        <p role='alert' className='border-regular bg-white p-[0.75rem] font-bold'>{errorMessage}</p>
      }

      <div className={`grid items-start gap-[0.875rem] md:gap-[1.25rem] motion-safe:transition-[grid-template-columns] motion-safe:duration-500 ease-in-out ${isExpanded ? 'moods-expanded lg:grid-cols-[50%_minmax(0,1fr)]' : 'lg:grid-cols-[22.5rem_minmax(0,1fr)]'}`}>
        <div className={`min-w-0 ${showOn('log')}`}>
          <EmojiGrid favorites={favorites} isExpanded={isExpanded} setExpanded={setExpanded} onSelect={savePost} />
        </div>

        <div className='flex flex-col gap-[0.875rem] md:gap-[1.25rem] min-w-0'>
          <div className={showOn('log')}>
            <Panel titleRef={loggedTitle} title={justLogged ? 'Just logged' : 'Latest mood'} color='bg-chartreuse'>
              {latestPost ?
                <JustLogged
                  key={latestPost._id}
                  post={latestPost}
                  isFavorite={favorites.includes(latestPost.name)}
                  onUpdate={updateDetails}
                  onDelete={(postId) => deleteUserPost(postId, loggedTitle)}
                  onToggleFavorite={toggleFavorite}
                /> :
                <p>{isWaiting ? waitingText : 'Pick a mood to save it. You can add a note after.'}</p>
              }
            </Panel>
          </div>
          <div className={showOn('stats')}>
            <StatTiles streak={isWaiting ? null : stats.streak} topFeeling={stats.topFeeling} />
          </div>
          <div className={showOn('history', 'stats')}>
            <Filters range={range} setRange={changeRange} feeling={feeling} setFeeling={changeFeeling} />
          </div>
          <div className={`grid grid-cols-[repeat(auto-fit,minmax(min(26rem,100%),1fr))] gap-[0.875rem] md:gap-[1.25rem] ${showOn('stats')}`}>
            <Panel title='Moods by feeling' color='bg-hot-pink'>
              <FeelingBars counts={stats.counts} selected={feeling} onSelect={changeFeeling} />
            </Panel>
            <Panel title='Share of feelings' color='bg-purple'>
              {stats.total ?
                <FeelingDonut counts={stats.counts} total={stats.total} /> :
                <p>{isWaiting ? waitingText : 'No moods in this date range.'}</p>
              }
            </Panel>
          </div>
        </div>
      </div>

      <div className={showOn('history')}>
        <Panel titleRef={historyTitle} title='History' color='bg-orange'>
          {stats.shown.length ?
            <UserPosts key={`${range}-${feeling}`} posts={stats.shown} deletePost={(postId) => deleteUserPost(postId, historyTitle)} /> :
            <p>{isWaiting ? waitingText : posts.length ? 'No moods match these filters.' : 'Your moods will show up here.'}</p>
          }
        </Panel>
      </div>
    </div>
  );
};

export default Dashboard;

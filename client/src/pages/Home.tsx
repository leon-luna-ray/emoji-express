import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePageTitle } from '@/hooks/usePageTitle';
import emojis from '@/lib/emojis';
import Demo from '@/components/Demo';
import Panel from '@/components/Panel';

const STEPS = [
  {
    title: '1. Tap a mood',
    color: 'bg-chartreuse',
    emoji: '👆',
    text: `Pick from ${emojis.length} emojis. It's saved right away.`,
  },
  {
    title: '2. Add a note',
    color: 'bg-hot-pink',
    emoji: '📝',
    text: 'Write down what happened, or skip it.',
  },
  {
    title: '3. Look back',
    color: 'bg-orange',
    emoji: '📊',
    text: 'See your history, your streak and the feelings you log most.',
  },
];

const HAPPY = emojis.findIndex(({ name }) => name === 'happy');
const EMOJI_DELAY = 800;
const EMOJI_CHANGES = 6; // Moving content has to stop within 5 seconds (WCAG 2.2.2)

// Has its own state so the rest of the page doesn't render on every change
const RotatingEmoji = () => {
  const [index, setIndex] = useState(HAPPY);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let changes = 0;
    const intervalId = setInterval(() => {
      changes += 1;
      if (changes === EMOJI_CHANGES) {
        clearInterval(intervalId);
        setIndex(HAPPY);
        return;
      }

      // Steps ahead by at least one, so the same emoji never shows twice in a row
      const step = 1 + Math.floor(Math.random() * (emojis.length - 1));
      setIndex((current) => (current + step) % emojis.length);
    }, EMOJI_DELAY);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <p aria-hidden='true' className='h-[7rem] md:h-[9rem] flex items-center justify-center text-[5.5rem] md:text-[7rem] leading-[100%]'>
      {emojis[index].emoji}
    </p>
  );
};

const AccountLinks = () => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ?
    <Link to='/dashboard' className='btn green link-btn'>Go To Dashboard</Link> :
    <>
      <Link to='/signup' className='btn yellow link-btn'>Signup</Link>
      <Link to='/login' className='btn green link-btn'>Login</Link>
    </>;
};

const HomePage = () => {
  usePageTitle();

  return (
    <div className='w-full max-w-[1064px] mx-auto flex flex-col gap-[2.5rem] md:gap-[3.5rem] p-[0.875rem] md:p-[1.25rem] text-black'>
      <section className='border-thick bg-electric-blue flex flex-col items-center gap-[1.25rem] text-center px-[1rem] py-[2rem] md:py-[3rem]'>
        <div className='flex-col-05'>
          <h1 className='font-primary text-[2rem]! md:text-[3rem]! leading-[110%]'>Emoji Express</h1>
          <p className='label-text-3'>Mood Tracking App</p>
        </div>
        <div>
          <p className='text-[2rem] md:text-[2.5rem] font-[500] leading-[110%]'>Today I feel</p>
          <RotatingEmoji />
        </div>
        <p className='max-w-[32rem]'>
          Tap an emoji to record how you feel. Add a note if you want to, then look back to see how your days have been.
        </p>
        <div className='flex flex-wrap justify-center gap-[0.5rem] md:gap-[0.875rem]'>
          <AccountLinks />
          <a href='#demo' className='btn plain link-btn'>Try it</a>
        </div>
      </section>

      <section aria-labelledby='how-it-works' className='flex-col-1'>
        <h2 id='how-it-works' className='section-title'>How it works</h2>
        <div className='grid md:grid-cols-3 gap-[0.875rem] md:gap-[1.25rem]'>
          {STEPS.map(({ title, color, emoji, text }) => (
            <Panel key={title} title={title} color={color}>
              <div className='flex md:flex-col items-center md:items-start gap-[1rem]'>
                <span aria-hidden='true' className='text-[2.75rem] leading-[100%]'>{emoji}</span>
                <p>{text}</p>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      <section id='demo' aria-labelledby='demo-title' className='flex-col-1 scroll-mt-[1.25rem]'>
        <div className='flex-col-03'>
          <h2 id='demo-title' className='section-title'>Try it</h2>
          <p>This is sample data. Nothing you do here is saved.</p>
        </div>
        <Demo />
      </section>

      <section aria-labelledby='account-title' className='border-thick bg-electric-blue flex flex-col md:flex-row md:items-center justify-between gap-[1.25rem] p-[1rem] md:p-[2rem]'>
        <div className='flex-col-03'>
          <h2 id='account-title' className='section-title'>Keep your own</h2>
          <p className='max-w-[32rem]'>Your moods are only visible to your account, and you can see them on any device.</p>
        </div>
        <div className='flex flex-wrap gap-[0.875rem] shrink-0'>
          <AccountLinks />
        </div>
      </section>
    </div>
  );
};

export default HomePage;

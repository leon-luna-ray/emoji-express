import type { Mood, Post } from '@/types';
import emojis from './emojis';
import { addDays, startOfDay } from './stats';

export const DEMO_FAVORITES = [
  'happy', 'calm', 'excited',
  'grateful', 'stressed', 'tired',
  'nervous', 'lonely', 'annoyed',
];

interface Sample {
  name: string;
  daysAgo: number;
  time: [hours: number, minutes: number];
  note?: string;
}

// Newest first. Today is left out, so logging a mood adds to the streak.
const samples: Sample[] = [
  { name: 'calm', daysAgo: 1, time: [20, 15], note: 'Long walk after dinner' },
  { name: 'stressed', daysAgo: 1, time: [11, 40], note: 'Two deadlines, one afternoon' },
  { name: 'happy', daysAgo: 2, time: [18, 5] },
  { name: 'excited', daysAgo: 3, time: [9, 30], note: 'Booked the trip!' },
  { name: 'grateful', daysAgo: 4, time: [21, 10], note: 'Dinner with old friends' },
  { name: 'proud', daysAgo: 8, time: [16, 45], note: 'It went well' },
  { name: 'nervous', daysAgo: 8, time: [8, 25], note: 'Big presentation' },
];

export const createDemoPost = ({ name, secondary, type, level, emoji }: Mood, createdAt: Date): Post => ({
  _id: `demo-${name}-${createdAt.getTime()}`,
  userId: 'demo',
  createdAt: createdAt.toISOString(),
  name,
  secondary,
  type,
  level: String(level),
  emoji,
  tags: [],
});

export const createDemoPosts = (now = new Date()): Post[] =>
  samples.flatMap(({ name, daysAgo, time, note }) => {
    const mood = emojis.find((emoji) => emoji.name === name);
    if (!mood) return [];

    const createdAt = addDays(startOfDay(now), -daysAgo);
    createdAt.setHours(...time);
    return [{ ...createDemoPost(mood, createdAt), note }];
  });

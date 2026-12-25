import type { Feeling, FeelingId, Mood, Post } from '@/types';
import emojis from './emojis';

// Every mood belongs to one of these. The colors are the same everywhere so a
// feeling is easy to recognize, and class names are written out in full so
// Tailwind finds them.
const feelings: Feeling[] = [
  { id: 'happy', label: 'Happy', emoji: '🙂', bg: 'bg-yellow text-black', stroke: 'stroke-yellow' },
  { id: 'surprised', label: 'Surprised', emoji: '😮', bg: 'bg-orange text-black', stroke: 'stroke-orange' },
  { id: 'angry', label: 'Angry', emoji: '😡', bg: 'bg-hot-pink text-black', stroke: 'stroke-hot-pink' },
  { id: 'fearful', label: 'Fearful', emoji: '😣', bg: 'bg-electric-violet text-white', stroke: 'stroke-electric-violet' },
  { id: 'sad', label: 'Sad', emoji: '🙁', bg: 'bg-electric-blue text-black', stroke: 'stroke-electric-blue' },
  { id: 'bad', label: 'Bad', emoji: '🥱', bg: 'bg-cyan text-black', stroke: 'stroke-cyan' },
  { id: 'disgusted', label: 'Disgusted', emoji: '🤢', bg: 'bg-lime text-black', stroke: 'stroke-lime' },
];

export const TAGS = ['work', 'sleep', 'friends', 'family', 'exercise', 'food'];

const byId = new Map<string, Feeling>(feelings.map((feeling) => [feeling.id, feeling]));
const fallback = byId.get('bad')!;

// Saved moods can have the type "afraid", which is shown as fearful
const aliases: Record<string, FeelingId> = { afraid: 'fearful' };

const find = (type = '') => byId.get(aliases[type] ?? type);

// Works for both a mood from emojis.js and a saved post
export const getFeeling = ({ type, name }: Pick<Mood | Post, 'type' | 'name'>): Feeling =>
  find(type) ??
  find(emojis.find((emoji) => emoji.name === name)?.type) ??
  fallback;

export default feelings;

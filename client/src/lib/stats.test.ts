import { describe, expect, it } from 'vitest';
import { createPost } from '@/test/helpers';
import {
  addDays,
  countFeelings,
  filterByFeeling,
  filterByRange,
  getAverageIntensity,
  getIntensitySeries,
  getStreak,
} from './stats';

const now = new Date(2026, 5, 15, 12); // June 15, noon
const daysAgo = (days: number, changes = {}) =>
  createPost({ createdAt: addDays(now, -days).toISOString(), ...changes });

describe('getStreak', () => {
  it('counts days in a row, once per day', () => {
    expect(getStreak([daysAgo(0), daysAgo(0), daysAgo(1), daysAgo(2), daysAgo(4)], now)).toBe(3);
  });

  it('is not broken by an empty today', () => {
    expect(getStreak([daysAgo(1), daysAgo(2)], now)).toBe(2);
  });

  it('is zero after a missed day, or with no moods', () => {
    expect(getStreak([daysAgo(2), daysAgo(3)], now)).toBe(0);
    expect(getStreak([], now)).toBe(0);
  });

  it.each([
    ['forward', new Date(2026, 2, 9, 0, 30)],
    ['back', new Date(2026, 10, 2, 23, 30)],
  ])('continues when the clocks go %s', (_, date) => {
    const posts = [0, 1, 2].map((days) => createPost({ createdAt: addDays(date, -days).toISOString() }));
    expect(getStreak(posts, date)).toBe(3);
  });
});

describe('filters', () => {
  it('includes today in a date range', () => {
    const posts = [daysAgo(0), daysAgo(6), daysAgo(7)];
    expect(filterByRange(posts, '7', now)).toEqual(posts.slice(0, 2));
    expect(filterByRange(posts, 'all', now)).toEqual(posts);
  });

  it('filters by feeling, showing "afraid" as fearful', () => {
    const happy = createPost();
    const afraid = createPost({ name: 'afraid', type: 'afraid' });
    expect(filterByFeeling([happy, afraid], 'fearful')).toEqual([afraid]);
    expect(filterByFeeling([happy, afraid], 'all')).toHaveLength(2);
  });
});

describe('countFeelings', () => {
  it('returns every feeling, most felt first', () => {
    const counts = countFeelings([
      createPost({ type: 'sad' }),
      createPost({ type: 'sad' }),
      createPost({ type: 'happy' }),
      createPost({ type: 'angry' }),
    ]);
    expect(counts).toHaveLength(7);
    expect(counts[0]).toMatchObject({ id: 'sad', count: 2, share: 0.5 });
  });

  it('has no shares without moods', () => {
    expect(countFeelings([]).every(({ count, share }) => count === 0 && share === 0)).toBe(true);
  });
});

describe('intensity', () => {
  it('averages only the moods that have one', () => {
    expect(getAverageIntensity([daysAgo(0, { intensity: 2 }), daysAgo(0, { intensity: 5 }), daysAgo(0)])).toBe(3.5);
    expect(getAverageIntensity([daysAgo(0)])).toBeNull();
  });

  it('has a point per day for short ranges and per week for long ones', () => {
    const posts = [daysAgo(0, { intensity: 2 }), daysAgo(0, { intensity: 4 }), daysAgo(3, { intensity: 5 })];

    const week = getIntensitySeries(posts, '7', now);
    expect(week.isWeekly).toBe(false);
    expect(week.slots).toHaveLength(7);
    expect(week.points.map(({ index, value }) => [index, value])).toEqual([[3, 5], [6, 3]]);

    expect(getIntensitySeries(posts, '90', now).isWeekly).toBe(true);
  });
});

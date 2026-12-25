import feelings, { getFeeling } from './feelings';

export const RANGES = [
  { id: '7', label: '7 days', days: 7 },
  { id: '30', label: '30 days', days: 30 },
  { id: '90', label: '90 days', days: 90 },
  { id: 'all', label: 'All', days: null },
];

const MAX_DAILY_POINTS = 31;

// Days are the user's local days. Dates are moved with setDate, not by adding
// 24 hours, so days when the clocks change are handled correctly.
export const startOfDay = (value) => {
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
};

export const addDays = (value, days) => {
  const date = new Date(value);
  date.setDate(date.getDate() + days);
  return date;
};

const startOfWeek = (value) => {
  const day = startOfDay(value);
  return addDays(day, -((day.getDay() + 6) % 7)); // Monday
};

const average = (numbers) =>
  numbers.reduce((sum, number) => sum + number, 0) / numbers.length;

const getIntensities = (posts) =>
  posts.map((post) => post.intensity).filter((intensity) => intensity != null);

export const filterByRange = (posts, rangeId, now = new Date()) => {
  const days = RANGES.find((range) => range.id === rangeId)?.days;
  if (!days) return posts;

  const from = addDays(startOfDay(now), 1 - days);
  return posts.filter((post) => new Date(post.createdAt) >= from);
};

export const filterByFeeling = (posts, feelingId) =>
  feelingId === 'all'
    ? posts
    : posts.filter((post) => getFeeling(post).id === feelingId);

// All seven feelings, most felt first
export const countFeelings = (posts) => {
  const counts = {};
  posts.forEach((post) => {
    const { id } = getFeeling(post);
    counts[id] = (counts[id] ?? 0) + 1;
  });

  return feelings
    .map((feeling) => {
      const count = counts[feeling.id] ?? 0;
      return { ...feeling, count, share: posts.length ? count / posts.length : 0 };
    })
    .sort((a, b) => b.count - a.count);
};

export const getAverageIntensity = (posts) => {
  const intensities = getIntensities(posts);
  return intensities.length ? average(intensities) : null;
};

// Average intensity per day, or per week when there are too many days to read.
// `slots` is how many days or weeks the chart covers. Those without an
// intensity have no point.
export const getIntensitySeries = (posts, rangeId, now = new Date()) => {
  const rated = posts.filter((post) => post.intensity != null);
  if (!rated.length) return { points: [], slots: [], isWeekly: false };

  const today = startOfDay(now);
  const days = RANGES.find((range) => range.id === rangeId)?.days;
  const oldest = Math.min(...rated.map((post) => new Date(post.createdAt)));
  const from = days ? addDays(today, 1 - days) : startOfDay(oldest);

  const isWeekly = addDays(from, MAX_DAILY_POINTS) <= today;
  const getSlot = isWeekly ? startOfWeek : startOfDay;

  const slots = [];
  for (let date = getSlot(from); date <= today; date = addDays(date, isWeekly ? 7 : 1)) {
    slots.push(date);
  }

  const intensities = new Map();
  rated.forEach((post) => {
    const key = getSlot(post.createdAt).getTime();
    intensities.set(key, [...(intensities.get(key) ?? []), post.intensity]);
  });

  const points = slots.flatMap((date, index) => {
    const values = intensities.get(date.getTime());
    return values ? [{ index, date, value: average(values), count: values.length }] : [];
  });

  return { points, slots, isWeekly };
};

// Days in a row with a mood. Today only counts once something is logged, but
// an empty today doesn't break the streak.
export const getStreak = (posts, now = new Date()) => {
  const days = new Set(posts.map((post) => startOfDay(post.createdAt).getTime()));

  let day = startOfDay(now);
  if (!days.has(day.getTime())) day = addDays(day, -1);

  let streak = 0;
  while (days.has(day.getTime())) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
};

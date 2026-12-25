export const formatDay = (value) =>
  new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const formatDateAndTime = (createdAt) => {
  if (!createdAt) {
    return { date: '', time: '' };
  }
  const date = new Date(createdAt);

  return {
    date: date.toLocaleDateString('en-US', { dateStyle: 'medium' }),
    time: date.toLocaleTimeString('en-US', { timeStyle: 'short' }),
  };
};

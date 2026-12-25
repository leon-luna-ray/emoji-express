export const formatDay = (value: string | number | Date) =>
  new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const formatDateAndTime = (createdAt?: string) => {
  if (!createdAt) {
    return { date: '', time: '' };
  }
  const date = new Date(createdAt);

  return {
    date: date.toLocaleDateString('en-US', { dateStyle: 'medium' }),
    time: date.toLocaleTimeString('en-US', { timeStyle: 'short' }),
  };
};

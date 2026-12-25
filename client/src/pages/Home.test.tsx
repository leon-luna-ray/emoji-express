import { act, screen, within } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import * as api from '@/lib/api';
import { renderPage } from '@/test/helpers';

vi.mock('@/lib/api');

beforeEach(() => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue(null);
});

it('offers signup and login to visitors', async () => {
  renderPage('/');
  expect(screen.getAllByRole('link', { name: 'Signup' })).not.toHaveLength(0);
  expect(screen.getAllByRole('link', { name: 'Login' })).not.toHaveLength(0);
});

it('links to the dashboard when logged in', async () => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue({ id: '1', email: 'ray@example.com' });
  renderPage('/');
  expect(await screen.findAllByRole('link', { name: 'Go To Dashboard' })).not.toHaveLength(0);
});

it('runs the demo without saving anything', async () => {
  const user = renderPage('/');
  const demo = within(screen.getByRole('region', { name: 'Try it' }));
  const getStreak = () => Number(demo.getByText('day streak').previousSibling?.textContent);
  const before = getStreak();

  await user.click(demo.getAllByRole('button', { name: 'Log happy' })[0]);

  expect(demo.getByText('Saved: happy')).toBeInTheDocument();
  expect(getStreak()).toBe(before + 1);

  await user.type(demo.getByLabelText('Note (optional)'), 'Sunny out');
  await user.tab();
  expect(demo.getByText('Sunny out')).toBeInTheDocument();

  await user.click(demo.getByRole('button', { name: 'Delete' }));
  expect(getStreak()).toBe(before);

  expect(api.createPost).not.toHaveBeenCalled();
  expect(api.updatePost).not.toHaveBeenCalled();
  expect(api.deletePost).not.toHaveBeenCalled();
});

it('keeps the emoji still for reduced motion', async () => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({ ...matchMedia(query), matches: true }));
  renderPage('/');
  const emoji = screen.getByText('Today I feel').nextSibling;
  expect(emoji).toHaveTextContent('🙂');

  await new Promise((resolve) => setTimeout(resolve, 1000));
  expect(emoji).toHaveTextContent('🙂');
});

it('stops changing the emoji within 5 seconds', async () => {
  vi.useFakeTimers();
  try {
    renderPage('/');
    const emoji = screen.getByText('Today I feel').nextSibling;

    await act(() => vi.advanceTimersByTimeAsync(800));
    expect(emoji).not.toHaveTextContent('🙂');

    await act(() => vi.advanceTimersByTimeAsync(4200));
    expect(emoji).toHaveTextContent('🙂');
    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(emoji).toHaveTextContent('🙂');
  } finally {
    vi.useRealTimers();
  }
});

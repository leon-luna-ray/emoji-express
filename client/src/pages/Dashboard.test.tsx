import { screen, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import * as api from '@/lib/api';
import { createPost, renderPage } from '@/test/helpers';

vi.mock('@/lib/api');

beforeEach(() => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue({ id: 'user-1', email: 'ray@example.com' });
  vi.mocked(api.fetchPosts).mockResolvedValue({ data: [createPost({ note: 'Long walk' })] } as never);
  vi.mocked(api.fetchFavorites).mockResolvedValue(['happy']);
});

const openDashboard = async () => {
  const user = renderPage('/dashboard');
  await screen.findByText('Saved: calm');
  await screen.findAllByRole('button', { name: 'Log happy' });
  return user;
};

it('sends visitors to login', async () => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue(null);
  renderPage('/dashboard');
  expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument();
});

it('shows saved moods', async () => {
  await openDashboard();
  expect(screen.getByText('Long walk')).toBeInTheDocument();
  expect(screen.getByText('Showing 1 of 1')).toBeInTheDocument();
});

it('logs a mood', async () => {
  vi.mocked(api.createPost).mockResolvedValue({ data: createPost({ _id: 'post-2', name: 'happy' }) } as never);
  const user = await openDashboard();

  await user.click(screen.getAllByRole('button', { name: 'Log happy' })[0]);

  expect(await screen.findByText('Saved: happy')).toBeInTheDocument();
  expect(screen.getByText('happy logged').closest('[role=status]')).toBeInTheDocument();
  expect(screen.getByText('Showing 2 of 2')).toBeInTheDocument();
  expect(api.createPost).toHaveBeenCalledWith(expect.objectContaining({ name: 'happy', type: 'happy' }));
});

it('says so when a mood could not be saved', async () => {
  vi.mocked(api.createPost).mockRejectedValue(new Error());
  const user = await openDashboard();

  await user.click(screen.getAllByRole('button', { name: 'Log happy' })[0]);

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not save "happy"');
  expect(screen.getByText('Showing 1 of 1')).toBeInTheDocument();
});

it('saves a note when leaving the field', async () => {
  const user = await openDashboard();
  const note = screen.getByLabelText('Note (optional)');

  await user.clear(note);
  await user.type(note, 'Short walk');
  await user.tab();

  await waitFor(() => expect(api.updatePost).toHaveBeenLastCalledWith('post-1', { note: 'Short walk' }));
});

it('deletes a mood only after confirming', async () => {
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  const user = await openDashboard();

  await user.click(screen.getByRole('button', { name: 'Delete' }));
  expect(api.deletePost).not.toHaveBeenCalled();

  confirm.mockReturnValue(true);
  await user.click(screen.getByRole('button', { name: 'Delete' }));

  expect(await screen.findByText('Your moods will show up here.')).toBeInTheDocument();
  expect(api.deletePost).toHaveBeenCalledWith('post-1');
  expect(screen.getByText('Mood deleted')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Latest mood' })).toHaveFocus();
});

it('moves focus to the history title after deleting from the history', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  const user = await openDashboard();

  await user.click(screen.getByRole('button', { name: /^Delete calm/ }));

  expect(await screen.findByText('Mood deleted')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'History' })).toHaveFocus();
});

it('announces how many moods match a filter', async () => {
  const user = await openDashboard();
  await user.click(screen.getByRole('button', { name: /^Sad\s*0/ }));
  expect(screen.getByText('Moods in history: 0')).toBeInTheDocument();
});

it('says that moods are loading instead of missing', async () => {
  let finish = (_: unknown) => {};
  vi.mocked(api.fetchPosts).mockReturnValue(new Promise((resolve) => { finish = resolve; }) as never);
  renderPage('/dashboard');

  expect(await screen.findAllByText('Loading your moods...')).not.toHaveLength(0);
  expect(screen.queryByText('Your moods will show up here.')).not.toBeInTheDocument();

  finish({ data: [] });
  expect(await screen.findByText('Your moods will show up here.')).toBeInTheDocument();
  expect(screen.queryByText('Loading your moods...')).not.toBeInTheDocument();
});

it('does not call moods missing when they could not be loaded', async () => {
  vi.mocked(api.fetchPosts).mockRejectedValue(new Error());
  renderPage('/dashboard');

  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load your moods');
  expect(screen.getAllByText('Your moods could not be loaded.')).not.toHaveLength(0);
  expect(screen.queryByText('Your moods will show up here.')).not.toBeInTheDocument();
});

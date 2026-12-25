import { screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import * as api from '@/lib/api';
import { renderPage } from '@/test/helpers';

vi.mock('@/lib/api');

beforeEach(() => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue(null);
  vi.mocked(api.fetchPosts).mockResolvedValue({ data: [] } as never);
  vi.mocked(api.fetchFavorites).mockResolvedValue([]);
});

const submit = async () => {
  const user = renderPage('/login');
  await user.type(screen.getByLabelText('Email'), 'ray@example.com');
  await user.type(screen.getByLabelText('Password'), 'my-password');
  await user.click(screen.getByRole('button', { name: 'Login' }));
};

it('logs in and opens the dashboard', async () => {
  vi.mocked(api.loginUser).mockResolvedValue({ data: { user: { id: '1', email: 'ray@example.com' } } } as never);

  await submit();

  expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument();
  expect(api.loginUser).toHaveBeenCalledWith({ email: 'ray@example.com', password: 'my-password' });
});

it("shows the server's message and lets the user try again", async () => {
  vi.mocked(api.loginUser).mockRejectedValue(new Error());
  vi.mocked(api.getErrorMessage).mockReturnValue('Authentication failed');

  await submit();

  expect(await screen.findByRole('alert')).toHaveTextContent('Authentication failed');
  expect(screen.getByRole('button', { name: 'Login' })).toBeEnabled();
});

it('explains why an expired login ended', () => {
  renderPage('/login?expired');
  expect(screen.getByText(/your login has expired/i)).toBeInTheDocument();
});

import { screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import * as api from '@/lib/api';
import { renderPage } from '@/test/helpers';

vi.mock('@/lib/api');

beforeEach(() => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue(null);
});

const submit = async (confirmPassword: string) => {
  const user = renderPage('/signup');
  await user.type(screen.getByLabelText('Email'), 'ray@example.com');
  await user.type(screen.getByLabelText(/^Password/), 'my-password');
  await user.type(screen.getByLabelText('Confirm password'), confirmPassword);
  await user.click(screen.getByRole('button', { name: 'Signup' }));
};

it('creates the account and continues to login', async () => {
  vi.mocked(api.createNewUser).mockResolvedValue({ data: { message: 'ok' } } as never);

  await submit('my-password');

  expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument();
  expect(screen.getByText(/your account is ready/i)).toBeInTheDocument();
});

it('does not send passwords that differ', async () => {
  await submit('another-password');

  expect(await screen.findByRole('alert')).toHaveTextContent('Passwords do not match');
  const password = screen.getByLabelText(/^Password/);
  expect(password).toHaveFocus();
  expect(password).toBeInvalid();
  expect(password).toHaveAccessibleDescription('Passwords do not match');
  expect(api.createNewUser).not.toHaveBeenCalled();
});

it('shows why signing up failed', async () => {
  vi.mocked(api.createNewUser).mockRejectedValue(new Error());
  vi.mocked(api.getErrorMessage).mockReturnValue('Registration failed');

  await submit('my-password');

  expect(await screen.findByRole('alert')).toHaveTextContent('Registration failed');
});

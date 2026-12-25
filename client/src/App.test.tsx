import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import App from '@/App';
import * as api from '@/lib/api';

vi.mock('@/lib/api');
vi.mock('lenis/react', () => ({ ReactLenis: () => null }));

beforeEach(() => {
  vi.mocked(api.fetchCurrentUser).mockResolvedValue(null);
});

it('moves focus and changes the title when the page changes', async () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  const user = userEvent.setup();
  expect(document.title).toBe('Emoji Express | Mood tracker');
  expect(document.body).toHaveFocus();

  await user.click(screen.getAllByRole('link', { name: 'Signup' })[0]);

  expect(document.title).toBe('Signup | Emoji Express');
  expect(screen.getByRole('main')).toHaveFocus();
});

it('starts with a link to the content', async () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  await userEvent.setup().tab();

  const link = screen.getByRole('link', { name: 'Skip to content' });
  expect(link).toHaveFocus();
  expect(link).toHaveAttribute('href', `#${screen.getByRole('main').id}`);
});

it('shows a page for unknown addresses', () => {
  render(<MemoryRouter initialEntries={['/nope']}><App /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(document.title).toBe('Page not found | Emoji Express');
});

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    cleanup();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = '';
  });

  it('applies and persists an explicit dark theme', async () => {
    render(<ThemeToggle />);

    const selector = await screen.findByRole('combobox', { name: 'Theme preference' });
    fireEvent.change(selector, { target: { value: 'dark' } });

    await waitFor(() => {
      expect(document.documentElement).toHaveClass('dark');
    });
    expect(window.localStorage.getItem('bytewise-theme')).toBe('dark');
  });

  it('supports returning to the system preference', async () => {
    window.localStorage.setItem('bytewise-theme', 'light');
    render(<ThemeToggle />);

    const selector = await screen.findByRole('combobox', { name: 'Theme preference' });
    fireEvent.change(selector, { target: { value: 'system' } });

    expect(selector).toHaveValue('system');
    expect(window.localStorage.getItem('bytewise-theme')).toBe('system');
  });
});

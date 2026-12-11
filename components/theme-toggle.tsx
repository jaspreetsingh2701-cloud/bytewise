'use client';

import { useEffect, useState, type ChangeEvent } from 'react';

type ThemePreference = 'system' | 'light' | 'dark';

function applyTheme(preference: ThemePreference) {
  const systemPrefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = preference === 'dark' || (preference === 'system' && systemPrefersDark);

  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemePreference>('system');

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('bytewise-theme');
    const initialTheme: ThemePreference =
      storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'system';

    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme !== 'system' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => applyTheme('system');

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  function handleThemeChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextTheme = event.currentTarget.value as ThemePreference;
    setTheme(nextTheme);
    window.localStorage.setItem('bytewise-theme', nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <span className="sr-only">Theme preference</span>
      <span aria-hidden="true" className="text-base">◐</span>
      <select
        aria-label="Theme preference"
        value={theme}
        onChange={handleThemeChange}
        className="min-h-10 rounded-lg border border-slate-200 bg-white px-2 text-sm text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

'use client';

import { useEffect, useRef, type ChangeEvent } from 'react';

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
  const preferenceRef = useRef<ThemePreference>('system');
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('bytewise-theme');
    const initialTheme: ThemePreference =
      storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'system';

    preferenceRef.current = initialTheme;
    if (selectRef.current) {
      selectRef.current.value = initialTheme;
    }
    applyTheme(initialTheme);

    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (preferenceRef.current === 'system') {
        applyTheme('system');
      }
    };

    const handlePreferenceChange = (event: Event) => {
      const nextTheme = (event as CustomEvent<ThemePreference>).detail;
      preferenceRef.current = nextTheme;
      if (selectRef.current) {
        selectRef.current.value = nextTheme;
      }
      applyTheme(nextTheme);
    };

    window.addEventListener('bytewise-theme-change', handlePreferenceChange);
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      window.removeEventListener('bytewise-theme-change', handlePreferenceChange);
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  function handleThemeChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextTheme = event.currentTarget.value as ThemePreference;
    preferenceRef.current = nextTheme;
    window.localStorage.setItem('bytewise-theme', nextTheme);
    window.dispatchEvent(new CustomEvent('bytewise-theme-change', { detail: nextTheme }));
    applyTheme(nextTheme);
  }

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
      <span className="sr-only">Theme preference</span>
      <span aria-hidden="true" className="text-base">◐</span>
      <select
        ref={selectRef}
        aria-label="Theme preference"
        defaultValue="system"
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

import Link from 'next/link';
import { signOut } from '../app/auth/actions';
import { getAuthFeatures } from '@/lib/auth/features';
import { createClient } from '@/lib/supabase/server';
import { ThemeToggle } from './theme-toggle';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/java', label: 'Technologies' },
  { href: '/java/fundamentals', label: 'Java questions' },
];

function SearchForm({ compact = false }: { compact?: boolean }) {
  return (
    <form
      action="/search"
      method="get"
      role="search"
      aria-label="Search published learning content"
      className={compact ? 'w-full' : 'w-full max-w-sm'}
    >
      <label htmlFor={compact ? 'mobile-global-search' : 'global-search'} className="sr-only">
        Search published learning content
      </label>
      <div className="flex min-h-10 overflow-hidden rounded-lg border border-slate-200 bg-white focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky-600 dark:border-slate-700 dark:bg-slate-900">
        <input
          id={compact ? 'mobile-global-search' : 'global-search'}
          name="q"
          type="search"
          placeholder="Search learning content"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="px-3 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-600 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </button>
      </div>
    </form>
  );
}

async function AccountNavigation() {
  const { enabled } = getAuthFeatures();

  if (!enabled) {
    return null;
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const isSignedIn = Boolean(data?.claims?.sub);
  const { signupEnabled, signinEnabled } = getAuthFeatures();

  if (isSignedIn) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <form action={signOut}>
          <button
            type="submit"
            className="min-h-9 rounded-lg border border-slate-300 px-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:min-h-10 sm:px-3 sm:text-sm dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Sign out
          </button>
        </form>
      </div>
    );
  }

  if (!signupEnabled && !signinEnabled) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {signinEnabled ? (
        <Link
          href="/sign-in"
          className="rounded text-xs font-medium text-slate-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 sm:text-sm dark:text-slate-300 dark:hover:text-sky-400"
        >
          Sign in
        </Link>
      ) : null}
      {signupEnabled ? (
        <Link
          href="/sign-up"
          className="min-h-9 rounded-lg bg-slate-950 px-2 py-2 text-xs font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:min-h-10 sm:px-3 sm:text-sm dark:bg-white dark:text-slate-950"
        >
          Create account
        </Link>
      ) : null}
    </div>
  );
}

export async function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          aria-label="Bytewise home"
          className="flex shrink-0 items-center gap-2 rounded font-semibold tracking-tight text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:text-white"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950" aria-hidden="true">
            B
          </span>
          Bytewise
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded text-sm font-medium text-slate-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-0 flex-1 items-center justify-end gap-3 lg:flex">
          <SearchForm />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <details className="group relative">
            <summary className="grid min-h-9 min-w-9 cursor-pointer list-none place-items-center rounded-lg border border-slate-200 text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:min-h-10 sm:min-w-10 dark:border-slate-700 dark:text-slate-100">
              <span className="sr-only">Open navigation menu</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <nav aria-label="Mobile primary navigation" className="mb-4 grid gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <SearchForm compact />
            </div>
          </details>
        </div>

        <div className="shrink-0">
          <AccountNavigation />
        </div>
      </div>
    </header>
  );
}

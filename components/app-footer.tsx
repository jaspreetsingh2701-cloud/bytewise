import Link from 'next/link';

const links = [
  { href: '/java', label: 'Technologies' },
  { href: '/categories', label: 'Categories' },
  { href: '/roadmaps', label: 'Roadmaps' },
  { href: '/plans', label: 'Study plans' },
  { href: '/resources', label: 'Resources' },
  { href: '/search', label: 'Search' },
];

export function AppFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div><Link href="/" className="font-semibold tracking-tight">Bytewise</Link><p className="mt-1 text-sm text-slate-500">Learn software engineering by understanding the why.</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
          {links.map((link) => <Link key={link.href} href={link.href} className="hover:text-sky-700 dark:hover:text-sky-400">{link.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}

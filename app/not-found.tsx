import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
        404 · Not found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        This learning page is unavailable
      </h1>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
        The question may have moved, or it may not be published yet.
      </p>
      <Link
        href="/java/fundamentals"
        className="mt-7 w-fit rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
      >
        Browse Java Fundamentals
      </Link>
    </main>
  );
}

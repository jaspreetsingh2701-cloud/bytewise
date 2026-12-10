import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
        Learn software engineering by understanding the why
      </p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">Bytewise</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        Clear explanations, practical examples and structured learning paths for engineers who want
        to build strong foundations and make better technical decisions.
      </p>
      <div className="mt-9">
        <Link
          href="/java"
          className="inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
        >
          Start learning Java
        </Link>
      </div>
    </main>
  );
}

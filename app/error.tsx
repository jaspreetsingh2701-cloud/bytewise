'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-400">
        Something went wrong
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        We could not load this learning page
      </h1>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
        Your place in the learning experience is safe. Try loading the page again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-7 w-fit rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
      >
        Try again
      </button>
    </main>
  );
}

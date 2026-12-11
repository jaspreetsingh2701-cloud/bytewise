import Link from 'next/link';

export const metadata = {
  title: 'Learn Java | Bytewise',
  description: 'Build a strong Java foundation with clear explanations and practical examples.',
};

export default function JavaPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Java</span>
      </nav>
      <div className="mt-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Technology
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Learn Java, from fundamentals to production
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Understand the language first, then build toward Spring, databases and distributed
          systems. Start with focused questions that explain the why behind the code.
        </p>
      </div>
      <section className="mt-12 max-w-3xl rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Question-based learning</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Explore curated Java questions with explanations, code examples and validation
              guidance.
            </p>
          </div>
          <Link
            href="/java/fundamentals"
            className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
          >
            Explore questions
          </Link>
        </div>
        <p className="mt-5 text-xs text-slate-500">
          One curated collection is available in this first release.
        </p>
      </section>
    </main>
  );
}

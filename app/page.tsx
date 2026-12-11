import Link from 'next/link';
import { javaQuestions } from '../src/modules/content/java-catalogue';
import { javaQuestionStages } from '../src/modules/content/java-question-prompts';

const discoveryLinks = [
  {
    href: '/categories',
    eyebrow: 'Browse by subject',
    title: 'Categories',
    description: 'Jump into focused collections of questions organized around the Java curriculum.',
  },
  {
    href: '/roadmaps',
    eyebrow: 'Know what to learn',
    title: 'Roadmaps',
    description: 'See how concepts build from fundamentals toward production engineering.',
  },
  {
    href: '/plans',
    eyebrow: 'Build a learning habit',
    title: 'Study plans',
    description: 'Choose a 7, 30, 60 or 90-day schedule that matches your pace.',
  },
  {
    href: '/resources',
    eyebrow: 'Go deeper',
    title: 'Resources',
    description: 'Use curated official documentation and trusted technical references.',
  },
];

export default function HomePage() {
  const total = javaQuestions.filter((question) => question.status === 'published').length;

  return (
    <main>
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 to-white dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,.85fr)] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              Learn software engineering by understanding the why
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
              Build knowledge that{' '}
              <span className="text-sky-700 dark:text-sky-400">stays with you.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Clear explanations, worked examples and structured learning paths that take you from
              core concepts to real engineering decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/java"
                className="inline-flex min-h-12 items-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
              >
                Start learning Java
              </Link>
              <Link
                href="/roadmaps"
                className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:hover:bg-slate-900"
              >
                Explore roadmaps
              </Link>
            </div>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Start with Java
            </p>
            <h2 className="mt-3 text-2xl font-semibold">A complete learning journey</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              From developer setup and language foundations to Spring, distributed systems,
              deployment and the Paynex capstone.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-2xl font-semibold tabular-nums">{total}</p>
                <p className="mt-1 text-xs text-slate-500">Published questions</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-2xl font-semibold tabular-nums">{javaQuestionStages.length}</p>
                <p className="mt-1 text-xs text-slate-500">Curriculum stages</p>
              </div>
            </div>
            <Link
              href="/java/fundamentals"
              className="mt-6 inline-flex text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
            >
              Browse the Java question bank →
            </Link>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
            Explore Bytewise
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            Choose how you want to learn
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
            Browse a topic, follow a progression, commit to a schedule or go straight to a trusted
            reference.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {discoveryLinks.map((item) => (
            <article
              key={item.href}
              className="flex flex-col rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {item.eyebrow}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="mt-5 text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
              >
                Explore {item.title.toLowerCase()} →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Flagship technology
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Java: from foundations to production</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              A sequenced curriculum with question-led explanations, practical context and a clear
              progression through 16 stages.
            </p>
          </div>
          <Link
            href="/roadmaps/java"
            className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            View Java roadmap
          </Link>
        </div>
      </section>
    </main>
  );
}

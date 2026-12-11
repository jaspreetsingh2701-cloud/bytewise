import Link from 'next/link';
import { javaQuestionStages } from '../../src/modules/content/java-question-prompts';
import { javaQuestions } from '../../src/modules/content/java-catalogue';

export const metadata = {
  title: 'Roadmaps | Bytewise',
  description:
    'Follow structured technology roadmaps from fundamentals to production-level engineering.',
};

export default function RoadmapsPage() {
  const count = javaQuestions.filter((question) => question.status === 'published').length;

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Roadmaps</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Build capability in sequence
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Learning roadmaps
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Roadmaps describe what to learn and in what order. Start with foundations, build depth,
          then connect the concepts to production engineering.
        </p>
      </header>
      <section className="mt-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Available roadmap
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Java → Production engineer</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              A 16-stage progression spanning Java foundations, application engineering,
              persistence, Spring, distributed systems, deployment and the Paynex capstone.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-slate-800">
            {count} questions
          </span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {javaQuestionStages.slice(0, 4).map((stage) => (
            <div key={stage.number} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs font-semibold text-slate-500">Stage {stage.number}</p>
              <p className="mt-1 font-medium">{stage.title}</p>
            </div>
          ))}
        </div>
        <Link
          href="/roadmaps/java"
          className="mt-6 inline-flex rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
        >
          Explore Java roadmap
        </Link>
      </section>
      <p className="mt-8 text-sm text-slate-500">
        More technology roadmaps will appear as their curricula are published.
      </p>
    </main>
  );
}

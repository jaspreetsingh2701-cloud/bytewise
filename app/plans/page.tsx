import Link from 'next/link';
import { studyPlans } from '../../src/modules/content/study-plans';
import { javaQuestions } from '../../src/modules/content/java-catalogue';

export const metadata = {
  title: 'Study Plans | Bytewise',
  description:
    'Choose a realistic Java study schedule and work through the published question bank.',
};

export default function PlansPage() {
  const total = javaQuestions.filter((question) => question.status === 'published').length;

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Plans</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Turn learning into a routine
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Choose your study plan
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Pick a pace that fits your schedule. Each plan divides the published Java question bank
          into daily study targets; you can adjust the pace whenever you need.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          {total} questions · 16 curriculum stages · no account required
        </p>
      </header>
      <section
        className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        aria-label="Available study plans"
      >
        {studyPlans.map((plan) => (
          <article
            key={plan.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {plan.pace}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{plan.name}</h2>
            <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {plan.description}
            </p>
            <p className="mt-5 text-sm font-medium">
              {Math.ceil(total / plan.days)} questions/day on average
            </p>
            <Link
              href={`/plans/${plan.slug}`}
              className="mt-6 inline-flex rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
            >
              View schedule
            </Link>
          </article>
        ))}
      </section>
      <p className="mt-8 text-sm text-slate-500">
        These are suggested schedules, not tracked commitments. Daily completion tracking will be
        introduced with learner progress features.
      </p>
    </main>
  );
}

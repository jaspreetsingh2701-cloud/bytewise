import Link from 'next/link';
import { javaQuestionStages } from '../../src/modules/content/java-question-prompts';
import { javaQuestions } from '../../src/modules/content/java-catalogue';

export const metadata = {
  title: 'Learn Java | Bytewise',
  description: 'Build a strong Java foundation with clear explanations and practical examples.',
};

export default function JavaPage() {
  const total = javaQuestions.filter((question) => question.status === 'published').length;

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Java</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Technology · Flagship curriculum
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Learn Java, from fundamentals to production
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Understand the language first, then build toward Spring, databases and distributed
          systems. Follow a sequenced 16-stage curriculum with question-led learning and production
          context.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/roadmaps/java"
            className="rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            View Java roadmap
          </Link>
          <Link
            href="/java/fundamentals"
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
          >
            Browse all questions
          </Link>
          <Link
            href="/plans"
            className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-900"
          >
            Choose a study plan
          </Link>
        </div>
        <p className="mt-5 text-sm text-slate-500">
          {total} published questions · {javaQuestionStages.length} stages
        </p>
      </header>
      <section className="mt-12" aria-labelledby="curriculum-stages">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Curriculum
            </p>
            <h2 id="curriculum-stages" className="mt-2 text-2xl font-semibold">
              Explore the 16 stages
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Browse categories →
          </Link>
        </div>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {javaQuestionStages.map((stage) => {
            const count = javaQuestions.filter(
              (question) =>
                question.stageNumber === stage.number && question.status === 'published',
            ).length;

            return (
              <li
                key={stage.number}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <Link
                  href={`/categories/stage-${stage.number}`}
                  className="group block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Stage {stage.number} · {count} questions
                  </p>
                  <p className="mt-1 font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                    {stage.title}
                  </p>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}

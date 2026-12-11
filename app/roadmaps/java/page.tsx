import Link from 'next/link';
import { javaQuestions } from '../../../src/modules/content/java-catalogue';
import { javaQuestionStages } from '../../../src/modules/content/java-question-prompts';

export const metadata = {
  title: 'Java Roadmap | Bytewise',
  description: 'A 16-stage Java roadmap from language foundations to production engineering.',
};

export default function JavaRoadmapPage() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link href="/roadmaps" className="hover:text-sky-700">
          Roadmaps
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Java</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Java roadmap · 16 stages
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          From Java fundamentals to production engineering
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Follow the curriculum in order or use each stage as a map of the skills and concepts to
          develop. Every stage links to the published question bank.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          {javaQuestions.length} published questions · curriculum sequence
        </p>
      </header>
      <ol className="relative mt-10 space-y-4 border-l border-slate-200 pl-6 dark:border-slate-800">
        {javaQuestionStages.map((stage) => {
          const questions = javaQuestions.filter(
            (question) => question.stageNumber === stage.number && question.status === 'published',
          );
          const first = questions[0];

          return (
            <li
              key={stage.number}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="absolute -left-[2.05rem] top-6 grid size-6 place-items-center rounded-full border-2 border-sky-600 bg-white text-[10px] font-bold text-sky-700 dark:bg-slate-950 dark:text-sky-400">
                {stage.number}
              </span>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Stage {stage.number}
                  </p>
                  <h2 className="mt-1 text-lg font-semibold">{stage.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {questions.length} questions ·{' '}
                    {questions.filter((question) => question.difficulty === 'Beginner').length}{' '}
                    beginner ·{' '}
                    {questions.filter((question) => question.difficulty === 'Intermediate').length}{' '}
                    intermediate ·{' '}
                    {questions.filter((question) => question.difficulty === 'Advanced').length}{' '}
                    advanced
                  </p>
                </div>
                <Link
                  href={`/categories/stage-${stage.number}`}
                  className="text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
                >
                  Explore stage questions
                </Link>
              </div>
              {first ? (
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  Start here:{' '}
                  <Link
                    href={`/java/fundamentals/${first.slug}`}
                    className="font-medium underline underline-offset-4"
                  >
                    {first.title}
                  </Link>
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </main>
  );
}

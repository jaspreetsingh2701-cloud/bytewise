import Link from 'next/link';
import {
  getJavaCollection,
  getPublishedQuestionsForCollection,
} from '../../../src/modules/content/java-catalogue';
import { javaQuestionStages } from '../../../src/modules/content/java-question-prompts';

export const metadata = {
  title: 'Java Course Questions | Bytewise',
  description: 'Browse all Java course questions across 16 structured learning stages.',
};

export default function JavaFundamentalsPage() {
  const collection = getJavaCollection('fundamentals');
  const questions = collection ? getPublishedQuestionsForCollection(collection) : [];
  const stages = javaQuestionStages.map((stage) => ({
    ...stage,
    questions: questions.filter((question) => question.stageNumber === stage.number),
  }));

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link href="/java" className="hover:text-sky-700">
          Java
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Question bank</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Java · Complete question bank
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">All Java course questions</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Explore {questions.length} published questions across {stages.length} stages, from Java
          setup and language fundamentals to Spring, distributed systems and the Paynex capstone.
        </p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link
            href="/categories"
            className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Browse by category →
          </Link>
          <Link
            href="/roadmaps/java"
            className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            View roadmap →
          </Link>
          <Link
            href="/search"
            className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Search all questions →
          </Link>
        </div>
      </header>
      <div className="mt-10 space-y-10">
        {stages.map((stage) => (
          <section key={stage.number} aria-labelledby={`stage-${stage.number}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
              <h2 id={`stage-${stage.number}`} className="text-xl font-semibold">
                Stage {stage.number} · {stage.title}
              </h2>
              <Link
                href={`/categories/stage-${stage.number}`}
                className="text-sm text-sky-700 hover:underline dark:text-sky-400"
              >
                {stage.questions.length} questions · Explore category
              </Link>
            </div>
            <ol className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
              {stage.questions.map((question) => (
                <li key={question.questionId} className="py-4">
                  <Link
                    href={`/java/fundamentals/${question.slug}`}
                    className="group block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                  >
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400">
                        {question.questionId}
                      </span>
                      <span className="font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                        {question.title}
                      </span>
                    </span>
                    <span className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span>{question.difficulty}</span>
                      <span>{question.readingMinutes} min read</span>
                      <span>Answer available</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}

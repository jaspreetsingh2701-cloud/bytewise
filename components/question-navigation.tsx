import Link from 'next/link';
import type { JavaQuestion } from '../src/modules/content/java-catalogue';

export function QuestionNavigation({
  questions,
  activeSlug,
}: {
  questions: JavaQuestion[];
  activeSlug?: string;
}) {
  const navigationLabel = questions[0]
    ? `Java questions in Stage ${questions[0].stageNumber}`
    : 'Java questions';

  const links = (
    <ol className="space-y-1">
      {questions.map((question, index) => (
        <li key={question.slug}>
          <Link
            href={`/java/fundamentals/${question.slug}`}
            aria-current={question.slug === activeSlug ? 'page' : undefined}
            className={`block rounded-lg px-3 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              question.slug === activeSlug
                ? 'bg-sky-100 font-semibold text-sky-950 dark:bg-sky-950 dark:text-sky-100'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <span className="mr-2 text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</span>
            {question.title}
          </Link>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <aside className="hidden lg:block">
        <nav aria-label={navigationLabel} className="sticky top-8">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">In this collection</p>
          {links}
        </nav>
      </aside>
      <details className="group rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
        <summary className="cursor-pointer list-none font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600">
          Questions in this stage
          <span className="float-right text-slate-500 group-open:rotate-180" aria-hidden="true">⌄</span>
        </summary>
        <nav aria-label="Java Fundamentals questions" className="pt-3">
          {links}
        </nav>
      </details>
    </>
  );
}

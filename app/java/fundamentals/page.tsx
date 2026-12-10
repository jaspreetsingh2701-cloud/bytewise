import Link from 'next/link';
import { QuestionNavigation } from '../../../components/question-navigation';
import {
  getJavaCollection,
  getPublishedQuestionsForCollection,
} from '../../../src/modules/content/java-catalogue';

export const metadata = {
  title: 'Java Fundamentals Questions | Bytewise',
  description: 'Browse the Java Fundamentals question collection.',
};

export default function JavaFundamentalsPage() {
  const collection = getJavaCollection('fundamentals');
  const questions = collection ? getPublishedQuestionsForCollection(collection) : [];

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-10 sm:py-14">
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
        <span aria-current="page">Java Fundamentals</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Java · Question collection
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Java Fundamentals</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {collection?.description ?? 'Foundational Java questions.'}
        </p>
      </header>
      <section className="mt-10 grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <QuestionNavigation questions={questions} />
        <div>
          <h2 className="text-xl font-semibold">Start learning</h2>
          {questions.length > 0 ? (
            <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {questions.map((question) => (
                <li key={question.slug} className="py-5">
                  <Link
                    href={`/java/fundamentals/${question.slug}`}
                    className="group block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                  >
                    <span className="font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                      {question.title}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {question.summary}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span>{question.difficulty}</span>
                      <span>{question.readingMinutes} min read</span>
                      <span>{question.topic}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
              No published questions are available in this collection yet.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

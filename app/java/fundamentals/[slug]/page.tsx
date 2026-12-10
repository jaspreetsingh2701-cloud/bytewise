import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuestionContent } from '../../../../components/question-content';
import { QuestionNavigation } from '../../../../components/question-navigation';
import {
  getJavaCollection,
  getPublishedJavaQuestion,
  getPublishedQuestionsForCollection,
  javaQuestion,
} from '@/modules/content/java-catalogue';

type QuestionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [{ slug: javaQuestion.slug }];
}

export async function generateMetadata({ params }: QuestionPageProps) {
  const { slug } = await params;
  const question = getPublishedJavaQuestion(slug);

  return question
    ? { title: `${question.title} | Bytewise`, description: question.summary }
    : { title: 'Question not found | Bytewise' };
}

export default async function JavaQuestionPage({ params }: QuestionPageProps) {
  const { slug } = await params;
  const question = getPublishedJavaQuestion(slug);

  if (!question) {
    notFound();
  }

  const collection = getJavaCollection('fundamentals');
  const questions = collection ? getPublishedQuestionsForCollection(collection) : [];

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8 sm:py-12">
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
        <Link href="/java/fundamentals" className="hover:text-sky-700">
          Java Fundamentals
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Question</span>
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <QuestionNavigation questions={questions} activeSlug={question.slug} />
        <article className="min-w-0">
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.technology}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.readingMinutes} min read
              </span>
            </div>
            <h1
              id="question-title"
              tabIndex={-1}
              className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {question.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {question.summary}
            </p>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-slate-500">Primary topic</dt>
                <dd className="mt-1">{question.topic}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Version context</dt>
                <dd className="mt-1">{question.versionContext}</dd>
              </div>
            </dl>
          </header>
          <section className="border-b border-slate-200 py-6 dark:border-slate-800">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Prerequisites
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {question.prerequisites.map((item) => (
                <li
                  key={item}
                  className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800"
                >
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Learning objectives
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {question.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <div className="py-8">
            <QuestionContent question={question} />
          </div>
        </article>
      </div>
    </main>
  );
}

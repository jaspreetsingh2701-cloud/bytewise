import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuestionContent } from '../../../../components/question-content';
import { QuestionNavigation } from '../../../../components/question-navigation';
import { QuestionTitle } from '../../../../components/question-title';
import {
  getJavaCollection,
  getPublishedJavaQuestion,
  getPublishedQuestionsForStage,
  javaQuestions,
} from '../../../../src/modules/content/java-catalogue';

type QuestionPageProps = { params: Promise<{ slug: string }> };

const publishedQuestions = javaQuestions.filter((question) => question.status === 'published');

export function generateStaticParams() {
  return publishedQuestions.map((question) => ({ slug: question.slug }));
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
  if (!question) notFound();

  const collection = getJavaCollection('fundamentals');
  const stageQuestions = getPublishedQuestionsForStage(question.stageNumber);
  const questionIndex = publishedQuestions.findIndex((item) => item.slug === question.slug);
  const previousQuestion = questionIndex > 0 ? publishedQuestions[questionIndex - 1] : undefined;
  const nextQuestion =
    questionIndex < publishedQuestions.length - 1
      ? publishedQuestions[questionIndex + 1]
      : undefined;

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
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
          {collection?.title ?? 'Java questions'}
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{question.questionId}</span>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <QuestionNavigation questions={stageQuestions} activeSlug={question.slug} />
        <article className="min-w-0">
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">Java</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                Stage {question.stageNumber}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.questionId}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.readingMinutes} min read
              </span>
            </div>
            <QuestionTitle title={question.title} />
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {question.summary}
            </p>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-slate-500">Learning stage</dt>
                <dd className="mt-1">{question.stageTitle}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Version context</dt>
                <dd className="mt-1">{question.versionContext}</dd>
              </div>
            </dl>
          </header>

          {question.prerequisites.length > 0 || question.objectives.length > 0 ? (
            <section className="border-b border-slate-200 py-6 dark:border-slate-800">
              {question.prerequisites.length > 0 ? (
                <>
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
                </>
              ) : null}
              {question.objectives.length > 0 ? (
                <>
                  <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    What you will learn
                  </h2>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-300">
                    {question.objectives.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </section>
          ) : null}

          {question.sections.length >= 5 ? (
            <nav
              aria-label="On this page"
              className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-sm font-semibold">On this page</p>
              <ol className="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                {question.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-slate-600 underline-offset-4 hover:text-sky-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {question.sections.length > 0 ? (
            <div className="py-8">
              <QuestionContent question={question} />
            </div>
          ) : null}

          <nav
            aria-label="Question navigation"
            className="grid gap-3 border-t border-slate-200 py-8 dark:border-slate-800 sm:grid-cols-2"
          >
            {previousQuestion ? (
              <Link
                href={`/java/fundamentals/${previousQuestion.slug}`}
                className="rounded-xl border border-slate-200 p-4 hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:hover:border-sky-800"
              >
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  ← Previous question
                </span>
                <span className="mt-2 block font-semibold">{previousQuestion.title}</span>
                <span className="mt-1 block text-xs text-slate-500">
                  {previousQuestion.questionId}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {nextQuestion ? (
              <Link
                href={`/java/fundamentals/${nextQuestion.slug}`}
                className="rounded-xl border border-slate-200 p-4 text-left hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-right dark:border-slate-800 dark:hover:border-sky-800"
              >
                <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Next question →
                </span>
                <span className="mt-2 block font-semibold">{nextQuestion.title}</span>
                <span className="mt-1 block text-xs text-slate-500">{nextQuestion.questionId}</span>
              </Link>
            ) : null}
          </nav>
        </article>
      </div>
    </main>
  );
}

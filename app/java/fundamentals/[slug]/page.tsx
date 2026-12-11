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

type QuestionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return javaQuestions
    .filter((question) => question.status === 'published')
    .map((question) => ({ slug: question.slug }));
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
  const stageQuestions = getPublishedQuestionsForStage(question.stageNumber);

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
          {collection?.title ?? 'Java questions'}
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{question.questionId}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <QuestionNavigation questions={stageQuestions} activeSlug={question.slug} />
        <article className="min-w-0">
          <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                Java
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                Stage {question.stageNumber}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
                {question.questionId}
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

          {question.answerStatus === 'prompt-only' ? (
            <aside
              role="status"
              className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"
            >
              <h2 className="font-semibold">
                Question available · detailed answer in progress
              </h2>
              <p className="mt-2 text-sm leading-6">
                This question is part of the published Java question bank. Its full explanation,
                worked examples, common mistakes and references will be added in a reviewed content
                update. We are not presenting an unfinished answer as complete.
              </p>
            </aside>
          ) : null}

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
                    Learning objectives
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

          {question.sections.length > 0 ? (
            <div className="py-8">
              <QuestionContent question={question} />
            </div>
          ) : null}
        </article>
      </div>
    </main>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getStudyPlan, studyPlans } from '../../../src/modules/content/study-plans';
import { javaQuestions } from '../../../src/modules/content/java-catalogue';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studyPlans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const plan = getStudyPlan(slug);

  return plan
    ? { title: `${plan.name} | Bytewise`, description: plan.description }
    : { title: 'Study plan not found | Bytewise' };
}

export default async function StudyPlanDetailPage({ params }: Props) {
  const { slug } = await params;
  const plan = getStudyPlan(slug);
  if (!plan) notFound();

  const questions = javaQuestions.filter((question) => question.status === 'published');
  const days = Array.from({ length: plan.days }, (_, index) => {
    const start = Math.floor((index * questions.length) / plan.days);
    const end = Math.floor(((index + 1) * questions.length) / plan.days);
    return { number: index + 1, questions: questions.slice(start, end) };
  });

  return (
    <main className="mx-auto min-h-[70vh] max-w-5xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link href="/plans" className="hover:text-sky-700">
          Plans
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{plan.name}</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          {plan.pace} · {plan.days} days
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{plan.name}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {plan.description}
        </p>
        <p className="mt-4 text-sm text-slate-500">
          {questions.length} questions · {Math.ceil(questions.length / plan.days)} questions/day on
          average
        </p>
      </header>
      <div className="mt-10 space-y-3">
        {days.map((day) => (
          <details
            key={day.number}
            className="group rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
              <span>Day {day.number}</span>
              <span className="text-sm font-normal text-slate-500">
                {day.questions.length} questions{' '}
                <span aria-hidden="true" className="ml-2 group-open:rotate-180">
                  ⌄
                </span>
              </span>
            </summary>
            <ol className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {day.questions.map((question) => (
                <li key={question.slug} className="py-3">
                  <Link
                    href={`/java/fundamentals/${question.slug}`}
                    className="font-medium hover:text-sky-700 dark:hover:text-sky-400"
                  >
                    {question.title}
                  </Link>
                  <span className="ml-2 text-xs text-slate-500">
                    {question.difficulty} · {question.readingMinutes} min
                  </span>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
      <p className="mt-8 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-900 dark:text-slate-300">
        The daily split is generated from the current curriculum order. Use the day targets as a
        guide, take extra time for difficult topics, and revisit questions when needed. This plan
        does not yet save completion progress.
      </p>
    </main>
  );
}

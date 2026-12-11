import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getJavaCategories,
  getJavaCategoryBySlug,
} from '../../../src/modules/content/public-discovery';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getJavaCategories().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getJavaCategoryBySlug(slug);

  return category
    ? {
        title: `${category.title} | Bytewise Categories`,
        description: `Explore ${category.questions.length} Java questions in ${category.title}.`,
      }
    : { title: 'Category not found | Bytewise' };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const category = getJavaCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link href="/categories" className="hover:text-sky-700">
          Categories
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">{category.title}</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Java · Stage {category.number}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{category.title}</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          A focused collection of {category.questions.length} published questions. Work through the
          concepts in curriculum order, or jump to the question you need.
        </p>
      </header>
      <ol className="mt-10 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {category.questions.map((question, index) => (
          <li key={question.slug} className="py-5">
            <Link
              href={`/java/fundamentals/${question.slug}`}
              className="group block rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
            >
              <span className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-slate-400">
                  {String(index + 1).padStart(2, '0')} · {question.questionId}
                </span>
                <span className="font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">
                  {question.title}
                </span>
              </span>
              <span className="mt-2 block text-sm leading-6 text-slate-600 dark:text-slate-300">
                {question.summary}
              </span>
              <span className="mt-2 block text-xs text-slate-500">
                {question.difficulty} · {question.readingMinutes} min read
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-8">
        <Link
          href="/categories"
          className="text-sm font-semibold text-sky-700 hover:underline dark:text-sky-400"
        >
          ← All categories
        </Link>
      </p>
    </main>
  );
}

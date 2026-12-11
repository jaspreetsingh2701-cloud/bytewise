import Link from 'next/link';
import { getJavaCategories } from '../../src/modules/content/public-discovery';

export const metadata = {
  title: 'Categories | Bytewise',
  description: 'Explore Java learning categories and browse questions by subject area.',
};

export default function CategoriesPage() {
  const categories = getJavaCategories();
  const total = categories.reduce((sum, category) => sum + category.questions.length, 0);

  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Categories</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Browse by subject
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Learning categories
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Move directly to the subject you want to understand. Categories follow the published Java
          curriculum, so every count and question links to real learning content.
        </p>
        <p className="mt-4 text-sm text-slate-500">
          {categories.length} categories · {total} published questions
        </p>
      </header>
      <section
        className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        aria-label="Java categories"
      >
        {categories.map((category) => (
          <article
            key={category.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-800"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Stage {category.number}
            </p>
            <h2 className="mt-2 text-lg font-semibold">{category.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{category.questions.length} questions</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {category.questions.slice(0, 3).map((question) => (
                <li key={question.slug} className="line-clamp-1">
                  {question.title}
                </li>
              ))}
            </ul>
            <Link
              href={`/categories/${category.slug}`}
              className="mt-5 inline-flex items-center text-sm font-semibold text-sky-700 hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300"
            >
              Explore category{' '}
              <span aria-hidden="true" className="ml-1">
                →
              </span>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

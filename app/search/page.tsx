import Link from 'next/link';
import { javaQuestions } from '../../src/modules/content/java-catalogue';
import { searchPublishedQuestions } from '../../src/modules/search/search-published-content';

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    technology?: string;
    type?: string;
    category?: string;
    topic?: string;
    difficulty?: string;
  }>;
};

export const metadata = {
  title: 'Search | Bytewise',
  description: 'Search the complete published Bytewise learning catalogue.',
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const publishedQuestions = javaQuestions.filter((question) => question.status === 'published');
  const categories = [...new Set(publishedQuestions.map((question) => question.category))].sort();
  const topics = [...new Set(publishedQuestions.map((question) => question.topic))].sort();
  const filters = {
    query,
    technology: params.technology,
    contentType: params.type,
    category: params.category,
    topic: params.topic,
    difficulty: params.difficulty,
  };
  const hasFilters = Boolean(
    query ||
    params.technology ||
    params.type ||
    params.category ||
    params.topic ||
    params.difficulty,
  );
  const results = searchPublishedQuestions(publishedQuestions, filters);

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Search</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Discover
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Search learning content</h1>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          Search across every published Java question, including explanations, code examples,
          objectives and references.
        </p>
      </header>
      <form
        action="/search"
        method="get"
        role="search"
        aria-label="Search published content"
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <label htmlFor="search-query" className="text-sm font-semibold">
          Search terms
        </label>
        <input
          id="search-query"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Try HashMap, concurrency or defensive copies"
          className="mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-slate-950 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Technology</span>
            <select
              name="technology"
              defaultValue={params.technology ?? ''}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">All technologies</option>
              <option value="Java">Java</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Content type</span>
            <select
              name="type"
              defaultValue={params.type ?? ''}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">All content types</option>
              <option value="question">Questions</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Category</span>
            <select
              name="category"
              defaultValue={params.category ?? ''}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Topic</span>
            <select
              name="topic"
              defaultValue={params.topic ?? ''}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">All topics</option>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            <span className="font-medium">Difficulty</span>
            <select
              name="difficulty"
              defaultValue={params.difficulty ?? ''}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">Any difficulty</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="min-h-10 rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-white dark:text-slate-950"
          >
            Search
          </button>
          <Link
            href="/search"
            className="rounded px-2 py-2 text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-sky-700 dark:text-slate-300 dark:hover:text-sky-400"
          >
            Clear filters
          </Link>
        </div>
      </form>
      <section aria-live="polite" className="mt-10">
        {hasFilters ? (
          <>
            <p className="text-sm text-slate-500">
              {results.length} {results.length === 1 ? 'result' : 'results'} found across{' '}
              {publishedQuestions.length} published questions
            </p>
            {results.length > 0 ? (
              <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {results.map((question) => (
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
                        <span>{question.technology}</span>
                        <span>{question.category}</span>
                        <span>{question.topic}</span>
                        <span>{question.difficulty}</span>
                        <span>{question.readingMinutes} min read</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
                <h2 className="font-semibold">No matching published content</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Try a broader term or clear one or more filters to see available learning content.
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
            Enter a search term or choose a filter to explore the published catalogue.
          </p>
        )}
      </section>
    </main>
  );
}

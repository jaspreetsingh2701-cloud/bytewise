import type { ContentBlock, JavaQuestion } from '../src/modules/content/java-catalogue';

function ContentBlockView({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="leading-7 text-slate-700 dark:text-slate-300">{block.text}</p>;
    case 'heading':
      return <h3 className="text-lg font-semibold">{block.text}</h3>;
    case 'codeExample':
      return (
        <figure className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          {block.filename ? (
            <figcaption className="border-b border-slate-800 px-4 py-2 text-xs text-slate-300">
              {block.filename} · {block.language}
            </figcaption>
          ) : null}
          <pre className="overflow-x-auto p-4 text-sm leading-6 text-slate-100">
            <code>{block.code}</code>
          </pre>
          {block.output ? (
            <figcaption className="border-t border-slate-800 px-4 py-3 text-xs text-slate-300">
              <span className="mr-2 font-semibold uppercase tracking-wide text-slate-400">Output</span>
              <code>{block.output}</code>
            </figcaption>
          ) : null}
        </figure>
      );
    case 'callout':
      return (
        <aside className="rounded-xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-900 dark:bg-sky-950/40">
          <p className="font-semibold text-sky-950 dark:text-sky-100">{block.title}</p>
          <p className="mt-1 text-sm leading-6 text-sky-900 dark:text-sky-200">{block.text}</p>
        </aside>
      );
    case 'bulletList':
      return (
        <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-700 dark:text-slate-300">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case 'referenceList':
      return (
        <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-700 dark:text-slate-300">
          {block.items.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-slate-400 underline-offset-4 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:hover:text-sky-400"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      );
  }
}

export function QuestionContent({ question }: { question: JavaQuestion }) {
  return (
    <div className="space-y-10">
      {question.sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2 id={section.id} className="mb-4 scroll-mt-24 text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>
          <div className="space-y-4">
            {section.blocks.map((block) => <ContentBlockView key={block.id} block={block} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

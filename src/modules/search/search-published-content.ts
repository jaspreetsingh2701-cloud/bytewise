import type { JavaQuestion } from '../content/java-catalogue';

export type ContentSearchFilters = {
  query?: string;
  technology?: string;
  contentType?: string;
  category?: string;
  topic?: string;
  difficulty?: string;
};

function searchableText(question: JavaQuestion): string {
  const sectionText = question.sections
    .flatMap((section) => [
      section.title,
      ...section.blocks.flatMap((block) => {
        switch (block.type) {
          case 'paragraph':
          case 'heading':
            return [block.text];
          case 'codeExample':
            return [block.filename ?? '', block.code, block.output ?? '', block.language];
          case 'callout':
            return [block.title, block.text];
          case 'bulletList':
            return block.items;
          case 'referenceList':
            return block.items.flatMap((item) => [item.label, item.url]);
        }
      }),
    ])
    .join(' ');

  return [
    question.title,
    question.summary,
    question.technology,
    question.category,
    question.topic,
    question.difficulty,
    question.versionContext,
    ...question.prerequisites,
    ...question.objectives,
    sectionText,
  ]
    .join(' ')
    .toLocaleLowerCase();
}

export function searchPublishedQuestions(
  questions: readonly JavaQuestion[],
  filters: ContentSearchFilters = {},
): JavaQuestion[] {
  const terms = (filters.query ?? '')
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return questions.filter((question) => {
    if (question.status !== 'published') return false;
    if (
      filters.technology &&
      question.technology.toLocaleLowerCase() !== filters.technology.toLocaleLowerCase()
    ) {
      return false;
    }
    if (filters.contentType && filters.contentType !== 'question') return false;
    if (filters.category && question.category !== filters.category) return false;
    if (filters.topic && question.topic !== filters.topic) return false;
    if (filters.difficulty && question.difficulty !== filters.difficulty) return false;

    const content = searchableText(question);
    return terms.every((term) => content.includes(term));
  });
}

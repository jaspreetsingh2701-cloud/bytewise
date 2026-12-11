import { describe, expect, it } from 'vitest';
import { javaQuestion, javaQuestions } from '../content/java-catalogue';
import { searchPublishedQuestions } from './search-published-content';

describe('searchPublishedQuestions', () => {
  it('matches title, metadata and body terms without case sensitivity', () => {
    expect(searchPublishedQuestions([javaQuestion], { query: 'DEFENSIVE copies' })).toEqual([javaQuestion]);
  });

  it('searches across the complete published catalogue, not only the featured question', () => {
    const lateStageQuestion = javaQuestions.find((question) => question.questionId === 'J15.1');
    expect(lateStageQuestion).toBeDefined();
    expect(searchPublishedQuestions(javaQuestions, { query: lateStageQuestion!.title })).toContain(lateStageQuestion);
  });

  it('combines query and catalogue filters', () => {
    expect(searchPublishedQuestions([javaQuestion], { query: 'method', technology: 'java', contentType: 'question', category: 'Java Fundamentals', topic: 'Method invocation and parameter passing', difficulty: 'Beginner' })).toEqual([javaQuestion]);
  });

  it('excludes drafts from public search', () => {
    const draft = { ...javaQuestion, slug: 'unpublished-example', status: 'draft' as const };
    expect(searchPublishedQuestions([draft], { query: 'java' })).toEqual([]);
  });

  it('returns no results for unmatched filters or terms', () => {
    expect(searchPublishedQuestions([javaQuestion], { query: 'semantic search' })).toEqual([]);
    expect(searchPublishedQuestions([javaQuestion], { difficulty: 'Advanced' })).toEqual([]);
  });
});

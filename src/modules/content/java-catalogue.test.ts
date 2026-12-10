import { describe, expect, it } from 'vitest';
import {
  getJavaCollection,
  getPublishedJavaQuestion,
  getPublishedQuestionsForCollection,
  javaQuestion,
} from './java-catalogue';

describe('Java question catalogue', () => {
  it('exposes the approved Java Fundamentals collection in editorial order', () => {
    const collection = getJavaCollection('fundamentals');

    expect(collection?.questionSlugs).toEqual([javaQuestion.slug]);
    expect(getPublishedQuestionsForCollection(collection ?? { slug: '', title: '', description: '', questionSlugs: [] })).toHaveLength(1);
  });

  it('returns only published questions by canonical slug', () => {
    expect(getPublishedJavaQuestion(javaQuestion.slug)).toEqual(javaQuestion);
    expect(getPublishedJavaQuestion('unknown-question')).toBeUndefined();
  });

  it('keeps the first question aligned with the pass-by-value exemplar', () => {
    expect(javaQuestion.title).toBe('Is Java pass-by-value or pass-by-reference?');
    expect(javaQuestion.sections.some((section) => section.id === 'object-mutation')).toBe(true);
    expect(javaQuestion.sections.some((section) => section.id === 'reference-reassignment')).toBe(true);
  });
});

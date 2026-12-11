import { describe, expect, it } from 'vitest';
import {
  getJavaCollection,
  getPublishedJavaQuestion,
  getPublishedQuestionsForCollection,
  getPublishedQuestionsForStage,
  javaQuestion,
  javaQuestions,
} from './java-catalogue';
import { JAVA_QUESTION_PROMPT_COUNT, javaQuestionPrompts, javaQuestionStages } from './java-question-prompts';

describe('Java question catalogue', () => {
  it('exposes the complete Java question bank in editorial stage order', () => {
    const collection = getJavaCollection('fundamentals');
    const questions = collection
      ? getPublishedQuestionsForCollection(collection)
      : [];

    expect(questions).toHaveLength(222);
    expect(collection?.questionSlugs).toEqual(javaQuestions.map((question) => question.slug));
    expect(questions).toHaveLength(JAVA_QUESTION_PROMPT_COUNT);
    expect(questions.map((question) => question.stageNumber)).toEqual(
      [...questions.map((question) => question.stageNumber)].sort((a, b) => a - b),
    );
  });

  it('keeps all question IDs and slugs unique and accounts for every stage prompt', () => {
    expect(new Set(javaQuestions.map((question) => question.questionId)).size).toBe(222);
    expect(new Set(javaQuestions.map((question) => question.slug)).size).toBe(222);
    expect(javaQuestionStages).toHaveLength(16);
    expect(javaQuestionStages.reduce((sum, stage) => sum + stage.questionCount, 0)).toBe(222);
    expect(javaQuestionPrompts).toHaveLength(221);
  });

  it('returns only published questions by canonical slug', () => {
    expect(getPublishedJavaQuestion(javaQuestion.slug)).toEqual(javaQuestion);
    expect(getPublishedJavaQuestion('unknown-question')).toBeUndefined();
  });

  it('keeps the full pass-by-value exemplar intact', () => {
    expect(javaQuestion.questionId).toBe('J1.9');
    expect(javaQuestion.answerStatus).toBe('complete');
    expect(javaQuestion.title).toBe('Is Java pass-by-value or pass-by-reference?');
    expect(javaQuestion.sections.some((section) => section.id === 'object-mutation')).toBe(true);
    expect(javaQuestion.sections.some((section) => section.id === 'reference-reassignment')).toBe(true);
  });

  it('returns the questions for an individual stage', () => {
    expect(getPublishedQuestionsForStage(0)).toHaveLength(8);
    expect(getPublishedQuestionsForStage(15)).toHaveLength(15);
    expect(getPublishedQuestionsForStage(99)).toHaveLength(0);
  });

  it('provides structured answer sections for every published question', () => {
    expect(javaQuestions.every((question) => question.answerStatus === 'complete')).toBe(true);
    expect(javaQuestions.every((question) => question.sections.length > 0)).toBe(true);
    expect(javaQuestions.every((question) =>
      question.sections.some((section) => section.id === 'short-answer'),
    )).toBe(true);
  });
});

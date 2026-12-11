import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { javaQuestion, javaQuestions } from '../../../../src/modules/content/java-catalogue';
import JavaQuestionPage, { generateStaticParams } from './page';

afterEach(() => {
  cleanup();
});

describe('Java question page', () => {
  it('pre-renders every published question prompt', () => {
    expect(generateStaticParams()).toHaveLength(222);
    expect(generateStaticParams()).toEqual(
      javaQuestions.map((question) => ({ slug: question.slug })),
    );
  });

  it('renders the complete pass-by-value exemplar and its in-page navigation', async () => {
    render(await JavaQuestionPage({ params: Promise.resolve({ slug: javaQuestion.slug }) }));
    expect(screen.getByRole('heading', { name: javaQuestion.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Testing and validation' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Question navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Previous question/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Next question/ })).toBeInTheDocument();
  });

  it('renders a structured answer for a question from the Java bank', async () => {
    const question = javaQuestions.find((item) => item.questionId === 'J0.6');
    if (!question) throw new Error('Expected J0.6 to exist in the Java question bank.');
    render(await JavaQuestionPage({ params: Promise.resolve({ slug: question.slug }) }));
    expect(screen.getByRole('heading', { name: question.title })).toBeInTheDocument();
    expect(question.answerStatus).toBe('complete');
    expect(screen.getByRole('heading', { name: 'Short answer' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Worked example' })).toBeInTheDocument();
  });
});

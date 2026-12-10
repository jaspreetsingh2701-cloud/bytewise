import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaQuestionPage from './page';
import { javaQuestion } from '@/src/modules/content/java-catalogue';

describe('Java question page', () => {
  it('renders the published question as a public learning resource', async () => {
    render(await JavaQuestionPage({ params: Promise.resolve({ slug: javaQuestion.slug }) }));

    expect(screen.getByRole('heading', { name: javaQuestion.title })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Java Fundamentals questions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Testing and validation' })).toBeInTheDocument();
  });
});

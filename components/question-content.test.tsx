import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { QuestionContent } from './question-content';
import { javaQuestion } from '../src/modules/content/java-catalogue';

afterEach(cleanup);

describe('QuestionContent', () => {
  it('renders section headings and inert Java code examples', () => {
    render(<QuestionContent question={javaQuestion} />);

    expect(screen.getByRole('heading', { name: 'Short answer' })).toBeInTheDocument();
    expect(screen.getByText(/class PrimitiveParameter/)).toBeInTheDocument();
    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Java Language Specification/ })).toHaveAttribute(
      'href',
      'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12',
    );
  });

  it('renders only the sections supplied by the content contract', () => {
    render(<QuestionContent question={javaQuestion} />);

    expect(screen.queryByRole('heading', { name: 'Empty section' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Follow-up questions' })).toBeInTheDocument();
  });
});

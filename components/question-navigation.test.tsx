import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QuestionNavigation } from './question-navigation';
import { javaQuestion } from '../src/modules/content/java-catalogue';

describe('QuestionNavigation', () => {
  it('marks the selected question and exposes desktop navigation and a mobile disclosure', () => {
    render(<QuestionNavigation questions={[javaQuestion]} activeSlug={javaQuestion.slug} />);

    expect(
      screen.getByRole('navigation', { name: 'Java questions in Stage 1' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: /Is Java pass-by-value or pass-by-reference/ })[0],
    ).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Questions in this stage')).toBeInTheDocument();
  });
});

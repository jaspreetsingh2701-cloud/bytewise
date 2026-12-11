import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QuestionNavigation } from './question-navigation';
import { javaQuestion } from '../src/modules/content/java-catalogue';

describe('QuestionNavigation', () => {
  it('marks the selected question and exposes named desktop and mobile navigation', () => {
    render(<QuestionNavigation questions={[javaQuestion]} activeSlug={javaQuestion.slug} />);

    expect(
      screen.getAllByRole('navigation', { name: 'Java questions in Stage 1' }),
    ).toHaveLength(2);
    expect(
      screen.getAllByRole('link', { name: /Is Java pass-by-value or pass-by-reference/ })[0],
    ).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Questions in this stage')).toBeInTheDocument();
  });
});

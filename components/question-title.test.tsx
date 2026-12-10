import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QuestionTitle } from './question-title';

describe('QuestionTitle', () => {
  it('moves focus to the selected question heading after navigation', async () => {
    render(<QuestionTitle title="Is Java pass-by-value or pass-by-reference?" />);

    const heading = screen.getByRole('heading', {
      name: 'Is Java pass-by-value or pass-by-reference?',
    });

    await waitFor(() => expect(heading).toHaveFocus());
  });
});

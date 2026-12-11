import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaFundamentalsPage from './page';

describe('Java course question bank', () => {
  it('lists all 222 published question prompts grouped by stage', () => {
    render(<JavaFundamentalsPage />);

    expect(screen.getByRole('heading', { name: 'All Java course questions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Stage 0/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Stage 15/ })).toBeInTheDocument();

    const links = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('/java/fundamentals/'));

    expect(links).toHaveLength(222);
    expect(
      screen.getByRole('link', {
        name: /Is Java pass-by-value or pass-by-reference/,
      }),
    ).toHaveAttribute(
      'href',
      '/java/fundamentals/is-java-pass-by-value-or-pass-by-reference',
    );
  });
});

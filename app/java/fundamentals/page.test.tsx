import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaFundamentalsPage from './page';

describe('Java Fundamentals collection', () => {
  it('lists the published question in the curated collection', () => {
    render(<JavaFundamentalsPage />);

    expect(screen.getByRole('heading', { name: 'Java Fundamentals' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Is Java pass-by-value or pass-by-reference/ })).toHaveAttribute(
      'href',
      '/java/fundamentals/is-java-pass-by-value-or-pass-by-reference',
    );
  });
});

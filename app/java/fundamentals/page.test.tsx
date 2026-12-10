import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaFundamentalsPage from './page';

describe('Java Fundamentals collection', () => {
  it('lists the published question in the curated collection', () => {
    render(<JavaFundamentalsPage />);

    expect(screen.getByRole('heading', { name: 'Java Fundamentals' })).toBeInTheDocument();
    const questionLinks = screen.getAllByRole('link', {
      name: /Is Java pass-by-value or pass-by-reference/,
    });

    expect(questionLinks.length).toBeGreaterThan(0);
    expect(questionLinks.every((link) => link.getAttribute('href') ===
      '/java/fundamentals/is-java-pass-by-value-or-pass-by-reference')).toBe(true);
  });
});

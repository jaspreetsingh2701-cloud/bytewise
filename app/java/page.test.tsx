import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaPage from './page';

describe('Java landing page', () => {
  it('introduces the complete Java course question bank', () => {
    render(<JavaPage />);

    expect(screen.getByRole('heading', { name: /Learn Java/ })).toBeInTheDocument();
    expect(screen.getByText(/222 published questions · 16 stages/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse all questions' })).toHaveAttribute(
      'href',
      '/java/fundamentals',
    );
    expect(screen.getByRole('link', { name: /Stage 15/ })).toHaveAttribute(
      'href',
      '/categories/stage-15',
    );
  });
});

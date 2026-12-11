import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaPage from './page';

describe('Java landing page', () => {
  it('introduces the complete Java course question bank', () => {
    render(<JavaPage />);

    expect(screen.getByRole('heading', { name: /Learn Java/ })).toBeInTheDocument();
    expect(screen.getByText('222', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('Published questions')).toBeInTheDocument();
    expect(screen.getByText('16', { exact: true })).toBeInTheDocument();
    expect(screen.getByText('Curriculum stages')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse all questions' })).toHaveAttribute(
      'href',
      '/java/fundamentals',
    );
    expect(screen.getByText('Stage 15')).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import NotFound from './not-found';

describe('NotFound', () => {
  it('explains that the content is unavailable and offers a recovery path', () => {
    render(<NotFound />);

    expect(
      screen.getByRole('heading', { name: 'This learning page is unavailable' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse Java Fundamentals' })).toHaveAttribute(
      'href',
      '/java/fundamentals',
    );
  });
});

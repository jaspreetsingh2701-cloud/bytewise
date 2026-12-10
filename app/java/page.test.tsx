import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JavaPage from './page';

describe('Java landing page', () => {
  it('introduces Java learning and links to the question collection', () => {
    render(<JavaPage />);

    expect(screen.getByRole('heading', { name: /Learn Java/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore questions' })).toHaveAttribute(
      'href',
      '/java/fundamentals',
    );
  });
});

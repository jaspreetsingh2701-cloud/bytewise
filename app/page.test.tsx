import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';

describe('Bytewise home page', () => {
  it('introduces the learning platform and links to Java', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: 'Bytewise' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start learning Java' })).toHaveAttribute(
      'href',
      '/java',
    );
  });
});

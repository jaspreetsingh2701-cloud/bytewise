import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from './page';

describe('foundation page', () => {
  it('renders the neutral Bytewise application shell', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: 'Bytewise' })).toBeInTheDocument();
    expect(screen.getByText(/engineering foundation is being established/i)).toBeInTheDocument();
  });
});

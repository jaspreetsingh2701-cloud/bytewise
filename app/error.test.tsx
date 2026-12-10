import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorPage from './error';

describe('Error boundary', () => {
  it('offers a retry action without exposing internal error details', () => {
    const reset = vi.fn();

    render(<ErrorPage error={new globalThis.Error('database password')} reset={reset} />);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(reset).toHaveBeenCalledOnce();
    expect(screen.queryByText('database password')).not.toBeInTheDocument();
  });
});

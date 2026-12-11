import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { createClient } = vi.hoisted(() => ({
  createClient: vi.fn(),
}));

vi.mock('@/lib/supabase/server', () => ({ createClient }));

import { GET } from './route';

describe('auth callback feature gates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.BYTEWISE_AUTH_ENABLED = 'true';
    process.env.BYTEWISE_SIGNUP_ENABLED = 'true';
  });

  it('does not contact Supabase when authentication is globally disabled', async () => {
    process.env.BYTEWISE_AUTH_ENABLED = 'false';

    const request = new NextRequest('http://localhost:3000/auth/callback?code=untrusted');
    const response = await GET(request);

    expect(response.headers.get('location')).toContain('/sign-in?error=disabled');
    expect(createClient).not.toHaveBeenCalled();
  });

  it('does not accept callback tokens when signup is disabled', async () => {
    process.env.BYTEWISE_SIGNUP_ENABLED = 'false';

    const request = new NextRequest(
      'http://localhost:3000/auth/callback?token_hash=untrusted&type=signup',
    );
    const response = await GET(request);

    expect(response.headers.get('location')).toContain('/sign-in?error=disabled');
    expect(createClient).not.toHaveBeenCalled();
  });
});

import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { createServerClient } = vi.hoisted(() => ({
  createServerClient: vi.fn(),
}));

vi.mock('@supabase/ssr', () => ({
  createServerClient,
}));

import { updateSession } from './proxy';

describe('Supabase session proxy', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    process.env.BYTEWISE_AUTH_ENABLED = 'true';
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'test-publishable-key';
  });

  it('skips Supabase entirely when the master switch is off', async () => {
    process.env.BYTEWISE_AUTH_ENABLED = 'false';
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    const request = new NextRequest('http://localhost:3000/java');
    const response = await updateSession(request);

    expect(response.status).toBe(200);
    expect(createServerClient).not.toHaveBeenCalled();
  });

  it('creates a Supabase server client and validates the session', async () => {
    const getClaims = vi.fn().mockResolvedValue({
      data: { claims: null },
      error: null,
    });

    createServerClient.mockReturnValue({
      auth: { getClaims },
    });

    const request = new NextRequest('http://localhost:3000/dashboard');

    await updateSession(request);

    expect(createServerClient).toHaveBeenCalledWith(
      'https://example.supabase.co',
      'test-publishable-key',
      expect.objectContaining({
        cookies: expect.objectContaining({
          getAll: expect.any(Function),
          setAll: expect.any(Function),
        }),
      }),
    );

    expect(getClaims).toHaveBeenCalledTimes(1);
  });

  it('propagates refreshed cookies and response headers', async () => {
    createServerClient.mockImplementation((_url, _key, options) => ({
      auth: {
        getClaims: vi.fn(async () => {
          options.cookies.setAll(
            [
              {
                name: 'sb-access-token',
                value: 'refreshed-token',
                options: {
                  path: '/',
                  httpOnly: true,
                },
              },
            ],
            {
              'Cache-Control': 'private, no-cache, no-store, must-revalidate, max-age=0',
            },
          );

          return {
            data: { claims: null },
            error: null,
          };
        }),
      },
    }));

    const request = new NextRequest('http://localhost:3000/dashboard');

    const response = await updateSession(request);

    expect(response.cookies.get('sb-access-token')?.value).toBe('refreshed-token');

    expect(response.headers.get('Cache-Control')).toBe(
      'private, no-cache, no-store, must-revalidate, max-age=0',
    );
  });

  it('throws when Supabase environment variables are missing while enabled', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;

    const request = new NextRequest('http://localhost:3000/dashboard');

    await expect(updateSession(request)).rejects.toThrow(
      'Missing Supabase environment variables while authentication is enabled.',
    );

    expect(createServerClient).not.toHaveBeenCalled();
  });
});

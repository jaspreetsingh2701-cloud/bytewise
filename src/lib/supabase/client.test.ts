import { beforeEach, describe, expect, it, vi } from 'vitest';

const { createBrowserClient } = vi.hoisted(() => ({
  createBrowserClient: vi.fn(),
}));

vi.mock('@supabase/ssr', () => ({
  createBrowserClient,
}));

describe('Supabase browser client', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();

    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'test-publishable-key';
  });

  it('creates a browser client using the configured environment variables', async () => {
    const mockClient = { auth: {} };
    createBrowserClient.mockReturnValue(mockClient);

    const { createClient } = await import('./client');

    const client = createClient();

    expect(createBrowserClient).toHaveBeenCalledWith(
      'https://example.supabase.co',
      'test-publishable-key',
    );
    expect(client).toBe(mockClient);
  });

  it('reuses the browser client instance', async () => {
    const mockClient = { auth: {} };
    createBrowserClient.mockReturnValue(mockClient);

    const { createClient } = await import('./client');

    const firstClient = createClient();
    const secondClient = createClient();

    expect(firstClient).toBe(secondClient);
    expect(createBrowserClient).toHaveBeenCalledTimes(1);
  });

  it('throws when Supabase environment variables are missing', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;

    const { createClient } = await import('./client');

    expect(() => createClient()).toThrow('Missing Supabase environment variables.');

    expect(createBrowserClient).not.toHaveBeenCalled();
  });
});

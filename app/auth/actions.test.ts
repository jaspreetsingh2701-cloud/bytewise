import { beforeEach, describe, expect, it, vi } from 'vitest';

const { createClient, redirect, revalidatePath } = vi.hoisted(() => ({
  createClient: vi.fn(),
  redirect: vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`);
  }),
  revalidatePath: vi.fn(),
}));

vi.mock('@/lib/supabase/server', () => ({ createClient }));
vi.mock('next/navigation', () => ({ redirect }));
vi.mock('next/cache', () => ({ revalidatePath }));

import { signIn, signUp } from './actions';

function createFormData(fields: Record<string, string> = {}): FormData {
  const formData = new FormData();

  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }

  return formData;
}

describe('auth server-action feature gates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.BYTEWISE_AUTH_ENABLED = 'true';
    process.env.BYTEWISE_SIGNUP_ENABLED = 'true';
    process.env.BYTEWISE_SIGNIN_ENABLED = 'true';
    process.env.BYTEWISE_SITE_URL = 'http://localhost:3000';
    process.env.NODE_ENV = 'test';
  });

  it('rejects direct sign-in action calls when sign-in is disabled', async () => {
    process.env.BYTEWISE_SIGNIN_ENABLED = 'false';

    await expect(signIn(createFormData())).rejects.toThrow('REDIRECT:/sign-in?error=disabled');
    expect(createClient).not.toHaveBeenCalled();
  });

  it('rejects direct sign-in action calls when the master switch is disabled', async () => {
    process.env.BYTEWISE_AUTH_ENABLED = 'false';

    await expect(signIn(createFormData())).rejects.toThrow('REDIRECT:/sign-in?error=disabled');
    expect(createClient).not.toHaveBeenCalled();
  });

  it('rejects direct sign-up action calls when sign-up is disabled', async () => {
    process.env.BYTEWISE_SIGNUP_ENABLED = 'false';

    await expect(signUp(createFormData())).rejects.toThrow('REDIRECT:/sign-up?error=disabled');
    expect(createClient).not.toHaveBeenCalled();
  });

  it('fails closed when the confirmation origin is not configured', async () => {
    delete process.env.BYTEWISE_SITE_URL;

    await expect(
      signUp(
        createFormData({
          email: 'learner@example.com',
          password: 'correct-horse-battery',
          confirmPassword: 'correct-horse-battery',
        }),
      ),
    ).rejects.toThrow('REDIRECT:/sign-up?error=configuration');

    expect(createClient).not.toHaveBeenCalled();
  });
});

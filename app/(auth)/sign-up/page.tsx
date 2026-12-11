import Link from 'next/link';
import { AuthSubmitButton } from '../../../components/auth-submit-button';
import { signUp } from '../../auth/actions';
import { getAuthFeatures } from '@/lib/auth/features';

type SignUpPageProps = {
  searchParams: Promise<{ error?: string; message?: string; next?: string }>;
};

export const metadata = {
  title: 'Create account | Bytewise',
  description: 'Create a Bytewise account and start your learning journey.',
};

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;
  const { signupEnabled, signinEnabled } = getAuthFeatures();

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Start learning
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Create your Bytewise account</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          One account for your learning journey. You can explore public lessons without signing in.
        </p>
      </div>

      {params.error === 'disabled' ? (
        <p
          role="status"
          className="mb-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          Account creation is currently disabled. You can continue exploring public lessons.
        </p>
      ) : null}
      {params.error === 'configuration' ? (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
        >
          Account creation is temporarily unavailable. Please try again later.
        </p>
      ) : null}
      {params.error === 'invalid-input' ? (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
        >
          Enter a valid email address, use a password with at least 8 characters, and make sure both
          password fields match.
        </p>
      ) : null}
      {params.error === 'signup-failed' ? (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
        >
          We could not create your account. Check your details and try again.
        </p>
      ) : null}
      {params.message === 'check-email' ? (
        <p
          role="status"
          className="mb-5 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          If an account can be created with this address, a confirmation email is on its way. Open
          the link in that email to finish signing up.
        </p>
      ) : null}

      {signupEnabled ? (
        <form action={signUp} className="grid gap-5">
          <input type="hidden" name="next" value={params.next ?? '/java'} />
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <p className="text-xs text-slate-500">Use at least 8 characters.</p>
          </div>
          <div className="grid gap-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          <AuthSubmitButton label="Create account" pendingLabel="Creating account…" />
        </form>
      ) : (
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Account creation is currently disabled. You can continue exploring public lessons.
        </p>
      )}

      {signinEnabled ? (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          Already have an account?{' '}
          <Link
            href={`/sign-in?next=${encodeURIComponent(params.next ?? '/java')}`}
            className="font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
          >
            Sign in
          </Link>
        </p>
      ) : null}
    </main>
  );
}

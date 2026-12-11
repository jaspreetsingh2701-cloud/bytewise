import Link from 'next/link';
import { AuthSubmitButton } from '../../../components/auth-submit-button';
import { signIn } from '../../auth/actions';
import { getAuthFeatures } from '@/lib/auth/features';

type SignInPageProps = {
  searchParams: Promise<{ error?: string; message?: string; next?: string }>;
};

const errorMessages: Record<string, string> = {
  disabled: 'Sign-in is currently unavailable.',
  'invalid-input': 'Enter your email address and password.',
  'invalid-credentials': 'The email address or password is incorrect.',
  'confirmation-failed':
    'This confirmation link is invalid or has expired. Request a new one and try again.',
};

export const metadata = {
  title: 'Sign in | Bytewise',
  description: 'Sign in to continue your learning on Bytewise.',
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const { signinEnabled, signupEnabled } = getAuthFeatures();
  const errorMessage = params.error ? errorMessages[params.error] : undefined;

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Welcome back
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sign in to Bytewise</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Continue learning with your Bytewise account.
        </p>
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
        >
          {errorMessage}
        </p>
      ) : null}
      {params.message === 'signed-out' ? (
        <p
          role="status"
          className="mb-5 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
        >
          You have been signed out.
        </p>
      ) : null}

      {signinEnabled ? (
        <>
          <form action={signIn} className="grid gap-5">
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
                autoComplete="current-password"
                required
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-950 outline-none focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <AuthSubmitButton label="Sign in" pendingLabel="Signing in…" />
          </form>
        </>
      ) : (
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Sign-in is currently disabled. You can continue exploring public lessons.
        </p>
      )}

      {signupEnabled ? (
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          New to Bytewise?{' '}
          <Link
            href={`/sign-up?next=${encodeURIComponent(params.next ?? '/java')}`}
            className="font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
          >
            Create an account
          </Link>
        </p>
      ) : null}
    </main>
  );
}

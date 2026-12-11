import { NextRequest, NextResponse } from 'next/server';
import { getAuthFeatures } from '@/lib/auth/features';
import { getSafeReturnTo } from '@/lib/auth/redirect';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { enabled, signupEnabled } = getAuthFeatures();

  if (!enabled || !signupEnabled) {
    return NextResponse.redirect(new URL('/sign-in?error=disabled', request.url));
  }

  const searchParams = request.nextUrl.searchParams;
  const returnTo = getSafeReturnTo(searchParams.get('next'));
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const otpType = searchParams.get('type');

  const supabase = await createClient();
  let authenticationError: Error | null = null;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    authenticationError = error;
  } else if (tokenHash && otpType === 'signup') {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: 'signup',
    });
    authenticationError = error;
  } else {
    authenticationError = new Error('Missing or invalid signup confirmation parameters.');
  }

  if (authenticationError) {
    return NextResponse.redirect(new URL('/sign-in?error=confirmation-failed', request.url));
  }

  return NextResponse.redirect(new URL(returnTo, request.url));
}

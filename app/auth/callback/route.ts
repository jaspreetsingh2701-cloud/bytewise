import type { EmailOtpType } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { getSafeReturnTo } from '@/lib/auth/redirect';
import { createClient } from '@/lib/supabase/server';

const allowedOtpTypes: EmailOtpType[] = [
  'signup',
  'invite',
  'magiclink',
  'recovery',
  'email_change',
  'email',
];

export async function GET(request: NextRequest) {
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
  } else if (
    tokenHash &&
    otpType &&
    allowedOtpTypes.includes(otpType as EmailOtpType)
  ) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: otpType as EmailOtpType,
    });
    authenticationError = error;
  } else {
    authenticationError = new Error(
      'Missing or invalid confirmation parameters.',
    );
  }

  if (authenticationError) {
    return NextResponse.redirect(
      new URL('/sign-in?error=confirmation-failed', request.url),
    );
  }

  return NextResponse.redirect(new URL(returnTo, request.url));
}

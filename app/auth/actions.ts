'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAuthFeatures, getConfiguredSiteUrl } from '@/lib/auth/features';
import { getSafeReturnTo } from '@/lib/auth/redirect';
import { createClient } from '@/lib/supabase/server';

function readTextField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

function readPassword(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

function getConfirmationUrl(returnTo: string): string | null {
  const siteUrl = getConfiguredSiteUrl();

  if (!siteUrl) {
    return null;
  }

  const callbackUrl = new URL('/auth/callback', siteUrl);
  callbackUrl.searchParams.set('next', returnTo);
  return callbackUrl.toString();
}

export async function signIn(formData: FormData): Promise<void> {
  const { enabled, signinEnabled } = getAuthFeatures();

  if (!enabled || !signinEnabled) {
    redirect('/sign-in?error=disabled');
  }

  const email = readTextField(formData, 'email').toLowerCase();
  const password = readPassword(formData, 'password');
  const returnTo = getSafeReturnTo(formData.get('next'));

  if (!email || !password) {
    redirect('/sign-in?error=invalid-input');
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect('/sign-in?error=invalid-credentials');
  }

  revalidatePath('/', 'layout');
  redirect(returnTo);
}

export async function signUp(formData: FormData): Promise<void> {
  const { enabled, signupEnabled } = getAuthFeatures();

  if (!enabled || !signupEnabled) {
    redirect('/sign-up?error=disabled');
  }

  const email = readTextField(formData, 'email').toLowerCase();
  const password = readPassword(formData, 'password');
  const confirmPassword = readPassword(formData, 'confirmPassword');
  const returnTo = getSafeReturnTo(formData.get('next'));
  const emailRedirectTo = getConfirmationUrl(returnTo);

  if (!email || !password || password.length < 8 || password !== confirmPassword) {
    redirect('/sign-up?error=invalid-input');
  }

  if (!emailRedirectTo) {
    redirect('/sign-up?error=configuration');
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo,
    },
  });

  if (error) {
    redirect('/sign-up?error=signup-failed');
  }

  revalidatePath('/', 'layout');

  if (data.session) {
    redirect(returnTo);
  }

  // Keep the response generic so account existence is not disclosed.
  redirect('/sign-up?message=check-email');
}

export async function signOut(): Promise<void> {
  // Sign-out intentionally remains available even when new authentication is disabled.
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/sign-in?message=signed-out');
}

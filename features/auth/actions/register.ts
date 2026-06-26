'use server';

import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';

import { signIn } from '@/auth';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { registerWithEmail } from '@/lib/auth/auth-service';
import { registerSchema } from '@/lib/validation/auth';
import type { AuthActionResult } from '@/lib/validation/auth-action';

export async function registerUser(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = registerSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  const result = await registerWithEmail(
    parsed.data.email,
    parsed.data.password
  );

  if ('error' in result) {
    return result;
  }

  try {
    await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: AUTH_ERRORS.invalidCredentials };
    }

    throw error;
  }

  redirect('/login');
}

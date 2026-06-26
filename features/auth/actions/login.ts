'use server';

import { AuthError } from 'next-auth';
import { redirect } from 'next/navigation';

import { signIn } from '@/auth';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { validateLoginCredentials } from '@/lib/auth/auth-service';
import { isRateLimited } from '@/lib/security/rate-limit';
import { loginSchema } from '@/lib/validation/auth';
import type { LoginActionResult } from '@/lib/validation/auth-action';

export async function loginUser(values: unknown): Promise<LoginActionResult> {
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  if (
    isRateLimited({
      key: `login:${parsed.data.email.trim().toLowerCase()}`,
      limit: 10,
      windowMs: 15 * 60 * 1000,
    })
  ) {
    return { error: AUTH_ERRORS.rateLimited };
  }

  const credentials = await validateLoginCredentials({
    email: parsed.data.email,
    password: parsed.data.password,
    twoFactorCode: parsed.data.twoFactorCode,
  });

  if ('twoFactorRequired' in credentials) {
    return { twoFactorRequired: true };
  }

  if ('error' in credentials) {
    return { error: credentials.error };
  }

  try {
    await signIn('credentials', {
      email: credentials.user.email,
      password: parsed.data.password,
      twoFactorCode: parsed.data.twoFactorCode,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: AUTH_ERRORS.invalidCredentials };
    }

    throw error;
  }

  redirect('/my-account');
}

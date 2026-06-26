'use server';

import { randomUUID } from 'crypto';

import {
  createPasswordResetToken,
  deletePasswordResetTokensByUserId,
} from '@/db/queries/password-reset-tokens';
import { findUserByEmail } from '@/db/queries/users';
import { sendPasswordResetEmail } from '@/lib/email/mailer';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { env } from '@/lib/env';
import {
  createPasswordResetTokenValue,
  hashPasswordResetToken,
  PASSWORD_RESET_TOKEN_TTL_MS,
} from '@/lib/security/password-reset-token';
import { isRateLimited } from '@/lib/security/rate-limit';
import { resetPasswordSchema } from '@/lib/validation/auth';
import type { AuthActionResult } from '@/lib/validation/auth-action';

export async function resetPasswordUser(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = resetPasswordSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  const email = parsed.data.email.trim().toLowerCase();

  if (
    isRateLimited({
      key: `reset-password:${email}`,
      limit: 3,
      windowMs: 60 * 60 * 1000,
    })
  ) {
    return { error: AUTH_ERRORS.rateLimited };
  }

  const user = await findUserByEmail(email);

  if (!user) {
    return { success: true };
  }

  const token = createPasswordResetTokenValue();
  const tokenHash = hashPasswordResetToken(token);
  const expiresAt = new Date(Date.now() + PASSWORD_RESET_TOKEN_TTL_MS);

  await deletePasswordResetTokensByUserId(user.id);

  await createPasswordResetToken({
    id: randomUUID(),
    userId: user.id,
    token: tokenHash,
    expiresAt,
  });

  const resetUrl = `${env.siteBaseUrl}/update-password?token=${token}`;

  if (env.emailDebug) {
    console.log('PASSWORD_RESET_LINK:', {
      email: user.email,
      url: resetUrl,
      expiresAt,
    });
  } else {
    try {
      await sendPasswordResetEmail({
        to: user.email,
        resetUrl,
      });
    } catch (error) {
      console.error('PASSWORD_RESET_EMAIL_FAILED:', error);

      return {
        error: isResendSandboxError(error)
          ? AUTH_ERRORS.resendSandboxRecipient
          : AUTH_ERRORS.emailSendFailed,
      };
    }
  }

  return { success: true };
}

const isResendSandboxError = (error: unknown) => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'responseCode' in error &&
    error.responseCode === 550
  );
};

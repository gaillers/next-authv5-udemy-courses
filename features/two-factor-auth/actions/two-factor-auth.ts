'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { auth } from '@/auth';
import {
  activateUserTwoFactorAuth,
  deactivateUserTwoFactorAuth,
  findUserTwoFactorAuthById,
  updateUserTwoFactorAuthPendingSecret,
} from '@/db/queries/users';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { decryptText, encryptText } from '@/lib/security/encryption';
import { isRateLimited } from '@/lib/security/rate-limit';
import {
  createTwoFactorAuthSetup,
  verifyTwoFactorCode,
} from '@/lib/security/two-factor-auth';
import type { AuthActionResult } from '@/lib/validation/auth-action';

const activateTwoFactorAuthSchema = z.object({
  code: z.string().trim().regex(/^\d{6}$/),
});

type GenerateTwoFactorAuthSetupResult = AuthActionResult & {
  secret?: string;
  otpAuthUrl?: string;
};

export async function generateTwoFactorAuthSetup(): Promise<GenerateTwoFactorAuthSetupResult> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { error: AUTH_ERRORS.sessionRequired };
  }

  if (
    isRateLimited({
      key: `2fa-generate:${userId}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    })
  ) {
    return { error: AUTH_ERRORS.rateLimited };
  }

  const user = await findUserTwoFactorAuthById(userId);

  if (!user) {
    return { error: AUTH_ERRORS.sessionRequired };
  }

  const { secret, otpAuthUrl } = createTwoFactorAuthSetup(user.email);

  await updateUserTwoFactorAuthPendingSecret(user.id, encryptText(secret));

  return {
    success: true,
    secret,
    otpAuthUrl,
  };
}

export async function activateTwoFactorAuth(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = activateTwoFactorAuthSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { error: AUTH_ERRORS.sessionRequired };
  }

  if (
    isRateLimited({
      key: `2fa-activate:${userId}`,
      limit: 10,
      windowMs: 15 * 60 * 1000,
    })
  ) {
    return { error: AUTH_ERRORS.rateLimited };
  }

  const user = await findUserTwoFactorAuthById(userId);

  if (!user?.twoFactorAuthPendingSecret) {
    return { error: AUTH_ERRORS.invalidTwoFactorCode };
  }

  const pendingSecret = decryptText(user.twoFactorAuthPendingSecret);

  if (!verifyTwoFactorCode(pendingSecret, parsed.data.code)) {
    return { error: AUTH_ERRORS.invalidTwoFactorCode };
  }

  await activateUserTwoFactorAuth(userId, encryptText(pendingSecret));
  revalidatePath('/my-account');

  return { success: true };
}

export async function deactivateTwoFactorAuth(): Promise<AuthActionResult> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return { error: AUTH_ERRORS.sessionRequired };
  }

  await deactivateUserTwoFactorAuth(userId);
  revalidatePath('/my-account');

  return { success: true };
}

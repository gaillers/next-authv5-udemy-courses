'use server';

import {
  deletePasswordResetToken,
  findValidPasswordResetToken,
} from '@/db/queries/password-reset-tokens';
import { updateUserPasswordAndInvalidateSessions } from '@/db/queries/users';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { hashPassword } from '@/lib/auth/password';
import { hashPasswordResetToken } from '@/lib/security/password-reset-token';
import { updatePasswordSchema } from '@/lib/validation/auth';
import type { AuthActionResult } from '@/lib/validation/auth-action';

export async function updatePasswordUser(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = updatePasswordSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  const resetToken = await findValidPasswordResetToken(
    hashPasswordResetToken(parsed.data.token)
  );

  if (!resetToken) {
    return { error: AUTH_ERRORS.invalidResetToken };
  }

  await updateUserPasswordAndInvalidateSessions(
    resetToken.userId,
    hashPassword(parsed.data.password)
  );
  await deletePasswordResetToken(resetToken.token);

  return { success: true };
}

'use server';

import { auth } from '@/auth';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { changePassword } from '@/lib/auth/auth-service';
import { changePasswordSchema } from '@/lib/validation/auth';
import { findUserByEmail } from '@/db/queries/users';
import type { AuthActionResult } from '@/lib/validation/auth-action';

export async function changePasswordUser(
  values: unknown
): Promise<AuthActionResult> {
  const session = await auth();

  const userId = await getSessionUserId(session?.user);

  if (!userId) {
    return { error: AUTH_ERRORS.sessionRequired };
  }

  const parsed = changePasswordSchema.safeParse(values);

  if (!parsed.success) {
    return { error: AUTH_ERRORS.invalidForm };
  }

  const result = await changePassword(
    userId,
    parsed.data.currentPassword,
    parsed.data.newPassword
  );

  if ('error' in result) {
    return result;
  }

  return { success: true };
}

const getSessionUserId = async (user?: {
  id?: string;
  email?: string | null;
}) => {
  if (user?.id) {
    return user.id;
  }

  if (!user?.email) {
    return null;
  }

  const dbUser = await findUserByEmail(user.email);

  return dbUser?.id ?? null;
};

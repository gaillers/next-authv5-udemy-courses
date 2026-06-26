import { randomUUID } from 'crypto';

import {
  createUser,
  findUserCredentialsByEmail,
  findUserByEmail,
  findUserById,
  updateUserPassword,
} from '@/db/queries/users';
import { AUTH_ERRORS } from '@/lib/auth/auth-errors';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import type {
  AuthResult,
  CredentialsValidationResult,
} from '@/lib/auth/types';
import { decryptText } from '@/lib/security/encryption';
import { verifyTwoFactorCode } from '@/lib/security/two-factor-auth';

export const registerWithEmail = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  const normalizedEmail = normalizeEmail(email);
  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    return { error: AUTH_ERRORS.userExists };
  }

  await createUser({
    id: randomUUID(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
  });

  return { success: true };
};

const normalizeEmail = (email: string) => {
  return email.trim().toLowerCase();
};

export const changePassword = async (
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<AuthResult> => {
  const user = await findUserById(userId);

  if (!user || !verifyPassword(currentPassword, user.passwordHash)) {
    return { error: AUTH_ERRORS.invalidPassword };
  }

  await updateUserPassword(user.id, hashPassword(newPassword));

  return { success: true };
};

export const validateLoginCredentials = async ({
  email,
  password,
  twoFactorCode,
}: {
  email: string;
  password: string;
  twoFactorCode?: string;
}): Promise<CredentialsValidationResult> => {
  const normalizedEmail = normalizeEmail(email);
  const user = await findUserCredentialsByEmail(normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: AUTH_ERRORS.invalidCredentials };
  }

  if (user.twoFactorAuthActivated && !twoFactorCode) {
    return { twoFactorRequired: true };
  }

  if (user.twoFactorAuthActivated) {
    if (!user.twoFactorAuthSecret) {
      return { error: AUTH_ERRORS.invalidTwoFactorCode };
    }

    const isValidCode = verifyTwoFactorCode(
      decryptText(user.twoFactorAuthSecret),
      twoFactorCode ?? ''
    );

    if (!isValidCode) {
      return { error: AUTH_ERRORS.invalidTwoFactorCode };
    }
  }

  return {
    success: true,
    user,
  };
};

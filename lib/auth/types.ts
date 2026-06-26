import type { findUserCredentialsByEmail } from '@/db/queries/users';

export type AuthSuccess = {
  success: true;
};

export type AuthFailure = {
  error: string;
};

export type AuthResult = AuthSuccess | AuthFailure;

export type CredentialsValidationSuccess = {
  success: true;
  user: NonNullable<Awaited<ReturnType<typeof findUserCredentialsByEmail>>>;
};

export type CredentialsValidationResult =
  | CredentialsValidationSuccess
  | AuthFailure
  | {
      twoFactorRequired: true;
    };

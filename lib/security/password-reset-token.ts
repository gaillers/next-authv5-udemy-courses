import { createHash, randomBytes } from 'crypto';

export const PASSWORD_RESET_TOKEN_TTL_MS = 15 * 60 * 1000;

export const createPasswordResetTokenValue = () => {
  return randomBytes(32).toString('base64url');
};

export const hashPasswordResetToken = (token: string) => {
  return createHash('sha256').update(token).digest('hex');
};

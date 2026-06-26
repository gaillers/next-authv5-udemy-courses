import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from 'crypto';

import { env } from '@/lib/env';

const ALGORITHM = 'aes-256-gcm';
const ENCRYPTED_PREFIX = 'enc:';
const IV_LENGTH = 12;

const key = createHash('sha256').update(env.authSecret).digest();

export const encryptText = (value: string) => {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(value, 'utf8'),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return [
    ENCRYPTED_PREFIX,
    iv.toString('base64url'),
    authTag.toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');
};

export const decryptText = (value: string) => {
  if (!value.startsWith(ENCRYPTED_PREFIX)) {
    return value;
  }

  const [, iv, authTag, encrypted] = value.split('.');

  if (!iv || !authTag || !encrypted) {
    throw new Error('Encrypted value is malformed');
  }

  const decipher = createDecipheriv(
    ALGORITHM,
    key,
    Buffer.from(iv, 'base64url')
  );
  decipher.setAuthTag(Buffer.from(authTag, 'base64url'));

  return Buffer.concat([
    decipher.update(Buffer.from(encrypted, 'base64url')),
    decipher.final(),
  ]).toString('utf8');
};

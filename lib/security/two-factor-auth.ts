import { generateSecret, generateURI, verifySync } from 'otplib';

const TWO_FACTOR_ISSUER = 'Next Auth Course';
const TWO_FACTOR_EPOCH_TOLERANCE_SECONDS = 30;

export const createTwoFactorAuthSetup = (email: string) => {
  const secret = generateSecret();
  const otpAuthUrl = generateURI({
    issuer: TWO_FACTOR_ISSUER,
    label: email,
    secret,
  });

  return {
    secret,
    otpAuthUrl,
  };
};

export const verifyTwoFactorCode = (secret: string, code: string) => {
  const verification = verifySync({
    token: code,
    secret,
    epochTolerance: TWO_FACTOR_EPOCH_TOLERANCE_SECONDS,
  });

  return verification.valid;
};

export const AUTH_ERRORS = {
  invalidForm: 'Please check the form fields.',
  invalidCredentials: 'Invalid email or password.',
  invalidPassword: 'Current password is incorrect.',
  sessionRequired: 'Please sign in again before changing your password.',
  userExists: 'User already exists.',
  invalidResetToken: 'Password reset link is invalid or expired.',
  emailSendFailed: 'Could not send password reset email. Please try again later.',
  resendSandboxRecipient:
    'Resend test mode can send emails only to your verified account email. Verify a domain in Resend to send to other addresses.',
  invalidTwoFactorCode: 'Invalid two-factor authentication code.',
  twoFactorCodeRequired: 'Two-factor authentication code is required.',
  rateLimited: 'Too many attempts. Please try again later.',
} as const;

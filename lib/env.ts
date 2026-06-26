const getRequiredEnv = (key: string) => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is not set`);
  }

  return value;
};

const getOptionalEnv = (key: string, fallback: string) => {
  return process.env[key] ?? fallback;
};

export const env = {
  get authSecret() {
    return getRequiredEnv('AUTH_SECRET');
  },
  get databaseUrl() {
    return getRequiredEnv('NEON_DATABASE_URL');
  },
  get emailDebug() {
    return process.env.EMAIL_DEBUG === 'true';
  },
  get emailFrom() {
    return getRequiredEnv('EMAIL_FROM');
  },
  get siteBaseUrl() {
    return getOptionalEnv('SITE_BASE_URL', 'http://localhost:3000');
  },
  get smtpHost() {
    return getRequiredEnv('SMTP_HOST');
  },
  get smtpPassword() {
    return getRequiredEnv('SMTP_PASSWORD');
  },
  get smtpPort() {
    return Number(getRequiredEnv('SMTP_PORT'));
  },
  get smtpUser() {
    return getRequiredEnv('SMTP_USER');
  },
};

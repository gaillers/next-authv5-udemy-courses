import nodemailer from 'nodemailer';

import {
  getPasswordResetEmailHtml,
  getPasswordResetEmailText,
} from '@/lib/email/templates/password-reset-email';
import { env } from '@/lib/env';

type SendPasswordResetEmailParams = {
  to: string;
  resetUrl: string;
};

export const mailer = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: env.smtpPort === 465,
  auth: {
    user: env.smtpUser,
    pass: env.smtpPassword,
  },
});

export const sendPasswordResetEmail = async ({
  to,
  resetUrl,
}: SendPasswordResetEmailParams) => {
  await mailer.sendMail({
    from: env.emailFrom,
    to,
    subject: 'Reset your password',
    text: getPasswordResetEmailText({ resetUrl }),
    html: getPasswordResetEmailHtml({ resetUrl }),
  });
};

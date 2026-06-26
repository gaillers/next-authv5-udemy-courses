type PasswordResetEmailTemplateParams = {
  resetUrl: string;
};

export const getPasswordResetEmailText = ({
  resetUrl,
}: PasswordResetEmailTemplateParams) => {
  return [
    'Reset your password',
    '',
    'Use this link to create a new password:',
    resetUrl,
    '',
    'This link expires in 15 minutes.',
  ].join('\n');
};

export const getPasswordResetEmailHtml = ({
  resetUrl,
}: PasswordResetEmailTemplateParams) => {
  return `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Reset your password</title>
      </head>
      <body style="margin:0;background:#f4f4f5;font-family:Arial,sans-serif;color:#18181b;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f4f5;padding:32px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background:#ffffff;border:1px solid #e4e4e7;border-radius:12px;padding:32px;">
                <tr>
                  <td>
                    <h1 style="margin:0 0 16px;font-size:24px;line-height:32px;font-weight:700;color:#09090b;">
                      Reset your password
                    </h1>
                    <p style="margin:0 0 24px;font-size:16px;line-height:24px;color:#52525b;">
                      Use the button below to create a new password for your account.
                    </p>
                    <a href="${resetUrl}" style="display:inline-block;background:#09090b;color:#ffffff;text-decoration:none;border-radius:8px;padding:12px 18px;font-size:14px;font-weight:700;">
                      Reset password
                    </a>
                    <p style="margin:24px 0 0;font-size:14px;line-height:20px;color:#71717a;">
                      This link expires in 15 minutes.
                    </p>
                    <p style="margin:16px 0 0;font-size:12px;line-height:18px;color:#a1a1aa;">
                      If you did not request this email, you can ignore it.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
};

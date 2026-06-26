import { config } from 'dotenv';
import { and, eq, isNotNull, notLike } from 'drizzle-orm';

config({ path: '.env.local' });

type ExistingUserTwoFactorSecret = {
  id: string;
  twoFactorAuthPendingSecret: string | null;
  twoFactorAuthSecret: string | null;
};

const ENCRYPTED_PREFIX = 'enc:';

const main = async () => {
  const { db } = await import('@/db/client');
  const { users } = await import('@/db/schema');
  const { encryptText } = await import('@/lib/security/encryption');

  const existingUsers = await db
    .select({
      id: users.id,
      twoFactorAuthPendingSecret: users.twoFactorAuthPendingSecret,
      twoFactorAuthSecret: users.twoFactorAuthSecret,
    })
    .from(users)
    .where(
      and(
        isNotNull(users.twoFactorAuthSecret),
        notLike(users.twoFactorAuthSecret, 'enc:%')
      )
    );

  const encryptIfNeeded = (value: string | null) => {
    if (!value || value.startsWith(ENCRYPTED_PREFIX)) {
      return value;
    }

    return encryptText(value);
  };

  for (const user of existingUsers satisfies ExistingUserTwoFactorSecret[]) {
    if (!user.twoFactorAuthSecret) continue;

    await db
      .update(users)
      .set({
        twoFactorAuthPendingSecret: encryptIfNeeded(
          user.twoFactorAuthPendingSecret
        ),
        twoFactorAuthSecret: encryptText(user.twoFactorAuthSecret),
      })
      .where(eq(users.id, user.id));
  }

  console.log(`Encrypted ${existingUsers.length} existing 2FA secret(s).`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

import { and, eq, gt } from 'drizzle-orm';

import { db } from '@/db/client';
import { passwordResetTokens } from '@/db/schema';

export const createPasswordResetToken = async (
  values: typeof passwordResetTokens.$inferInsert
) => {
  await db.insert(passwordResetTokens).values(values);
};

export const findValidPasswordResetToken = async (token: string) => {
  const [row] = await db
    .select()
    .from(passwordResetTokens)
    .where(
      and(
        eq(passwordResetTokens.token, token),
        gt(passwordResetTokens.expiresAt, new Date())
      )
    )
    .limit(1);

  return row ?? null;
};

export const deletePasswordResetToken = async (token: string) => {
  await db
    .delete(passwordResetTokens)
    .where(eq(passwordResetTokens.token, token));
};

export const deletePasswordResetTokensByUserId = async (userId: string) => {
  await db
    .delete(passwordResetTokens)
    .where(eq(passwordResetTokens.userId, userId));
};

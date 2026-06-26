import { eq, sql } from 'drizzle-orm';

import { db } from '@/db/client';
import { users } from '@/db/schema';

export const findUserByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return user ?? null;
};

export const findUserCredentialsByEmail = async (email: string) => {
  const [user] = await db
    .select({
      email: users.email,
      id: users.id,
      passwordHash: users.passwordHash,
      sessionVersion: users.sessionVersion,
      twoFactorAuthActivated: users.twoFactorAuthActivated,
      twoFactorAuthSecret: users.twoFactorAuthSecret,
    })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return user ?? null;
};

export const findUserById = async (id: string) => {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
};

export const findUserAccountById = async (id: string) => {
  const [user] = await db
    .select({
      email: users.email,
      id: users.id,
      twoFactorAuthActivated: users.twoFactorAuthActivated,
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
};

export const findUserSessionVersionById = async (id: string) => {
  const [user] = await db
    .select({
      sessionVersion: users.sessionVersion,
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
};

export const findUserTwoFactorAuthById = async (id: string) => {
  const [user] = await db
    .select({
      email: users.email,
      id: users.id,
      twoFactorAuthActivated: users.twoFactorAuthActivated,
      twoFactorAuthPendingSecret: users.twoFactorAuthPendingSecret,
      twoFactorAuthSecret: users.twoFactorAuthSecret,
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return user ?? null;
};

export const createUser = async (values: typeof users.$inferInsert) => {
  const [user] = await db.insert(users).values(values).returning();

  return user;
};

export const updateUserPassword = async (id: string, passwordHash: string) => {
  await db.update(users).set({ passwordHash }).where(eq(users.id, id));
};

export const updateUserPasswordAndInvalidateSessions = async (
  id: string,
  passwordHash: string
) => {
  await db
    .update(users)
    .set({
      passwordHash,
      sessionVersion: sql`${users.sessionVersion} + 1`,
    })
    .where(eq(users.id, id));
};

export const updateUserTwoFactorAuthPendingSecret = async (
  id: string,
  twoFactorAuthPendingSecret: string
) => {
  await db
    .update(users)
    .set({ twoFactorAuthPendingSecret })
    .where(eq(users.id, id));
};

export const activateUserTwoFactorAuth = async (
  id: string,
  twoFactorAuthSecret: string
) => {
  await db
    .update(users)
    .set({
      twoFactorAuthActivated: true,
      twoFactorAuthPendingSecret: null,
      twoFactorAuthSecret,
    })
    .where(eq(users.id, id));
};

export const deactivateUserTwoFactorAuth = async (id: string) => {
  await db
    .update(users)
    .set({
      twoFactorAuthActivated: false,
      twoFactorAuthPendingSecret: null,
      twoFactorAuthSecret: null,
    })
    .where(eq(users.id, id));
};

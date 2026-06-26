import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { validateLoginCredentials } from '@/lib/auth/auth-service';
import { findUserSessionVersionById } from '@/db/queries/users';
import { loginSchema } from '@/lib/validation/auth';

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
        twoFactorCode: { label: 'Two-factor code', type: 'text' },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) return null;

        const credentialsResult = await validateLoginCredentials({
          email: parsed.data.email,
          password: parsed.data.password,
          twoFactorCode: parsed.data.twoFactorCode,
        });

        if (!('success' in credentialsResult)) {
          return null;
        }

        return {
          id: credentialsResult.user.id,
          email: credentialsResult.user.email,
          sessionVersion: credentialsResult.user.sessionVersion,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.sessionVersion = Number(
          (user as { sessionVersion?: number }).sessionVersion ?? 1
        );
        token.invalidated = false;
        return token;
      }

      if (token.id && token.sessionVersion) {
        const currentUser = await findUserSessionVersionById(
          token.id as string
        );
        token.invalidated =
          !currentUser || currentUser.sessionVersion !== token.sessionVersion;
      }

      return token;
    },
    session({ session, token }) {
      if (token.invalidated) {
        session.user = undefined as never;
        return session;
      }

      if (session.user) {
        session.user.id = token.id as string;
      }

      return session;
    },
  },
});

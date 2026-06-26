import Link from 'next/link';

import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();
  const user = session?.user;

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <section className="w-full max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Next Auth Course
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-zinc-950">
          Auth.js credentials flow with Drizzle.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-zinc-600">
          Register, sign in, and manage your account with a small layered auth
          setup.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <Link
            href={user ? '/my-account' : '/login'}
            className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white"
          >
            {user ? 'Open Account' : 'Login'}
          </Link>
          {!user && (
            <Link
              href="/register"
              className="rounded-md border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-950"
            >
              Register
            </Link>
          )}
        </div>

        {user?.email && (
          <p className="mt-6 text-sm text-zinc-500">Signed in as {user.email}</p>
        )}
      </section>
    </main>
  );
}

import Link from 'next/link';
import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import { logoutUser } from '@/features/auth/actions/logout';

export default async function LoggedInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="flex h-14 items-center justify-between border-b bg-zinc-50 px-6">
        <nav className="flex items-center gap-5 text-sm font-semibold text-zinc-950">
          <Link href="/my-account">My Account</Link>
          <Link href="/change-password">Change Password</Link>
        </nav>

        <form action={logoutUser}>
          <button
            type="submit"
            className="cursor-pointer rounded-md bg-zinc-950 px-4 py-2 text-sm font-semibold text-white"
          >
            Logout
          </button>
        </form>
      </header>

      {children}
    </div>
  );
}

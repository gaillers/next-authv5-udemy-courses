import { auth } from '@/auth';
import { AccountCard } from '@/features/account/components/account-card';
import { findUserAccountById } from '@/db/queries/users';

export default async function MyAccountPage() {
  const session = await auth();
  const user = session?.user?.id
    ? await findUserAccountById(session.user.id)
    : null;

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <AccountCard
        email={user?.email}
        twoFactorAuthActivated={user?.twoFactorAuthActivated ?? false}
      />
    </main>
  );
}

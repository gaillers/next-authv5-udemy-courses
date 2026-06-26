import { UpdatePasswordForm } from '@/features/auth/components/update-password-form';

type UpdatePasswordPageProps = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default async function UpdatePasswordPage({
  searchParams,
}: UpdatePasswordPageProps) {
  const { token = '' } = await searchParams;

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <UpdatePasswordForm token={token} />
    </main>
  );
}

import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';

type ResetPasswordPageProps = {
  searchParams: Promise<{
    email?: string;
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { email } = await searchParams;

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <ResetPasswordForm initialEmail={email} />
    </main>
  );
}

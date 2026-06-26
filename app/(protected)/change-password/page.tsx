import { ChangePasswordForm } from '@/features/auth/components/change-password-form';

export default async function ChangePasswordPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <ChangePasswordForm />
    </main>
  );
}

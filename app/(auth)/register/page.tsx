import { RegisterForm } from '@/features/auth/components/register-form';

export default async function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <RegisterForm />
    </main>
  );
}

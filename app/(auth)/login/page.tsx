import { LoginForm } from '@/features/auth/components/login-form';

export default async function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <LoginForm />
    </main>
  );
}

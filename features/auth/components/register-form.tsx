'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { registerUser } from '@/features/auth/actions/register';
import {
  registerSchema,
  type RegisterFormValues,
} from '@/lib/validation/auth';

import { AuthForm } from '@/features/auth/components/auth-form';
import { registerFields } from '@/features/auth/config/auth-form-fields';
import { Toast } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';

export const RegisterForm = () => {
  const router = useRouter();
  const { toast, showError, showSuccess } = useToast();
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    form.clearErrors('root');

    const result = await registerUser(values);

    if (result?.error) {
      showError(result.error);
      return;
    }

    showSuccess('Account created successfully.');
    router.refresh();
  };

  return (
    <>
      {toast && <Toast type={toast.type} message={toast.message} />}

      <AuthForm<RegisterFormValues>
        title="Register"
        description="Create an account to get started."
        submitLabel="Register"
        submittingLabel="Creating account..."
        form={form}
        onSubmit={onSubmit}
        fields={registerFields}
        footer={
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-medium underline-offset-4 hover:underline"
            >
              Login
            </Link>
          </p>
        }
      />
    </>
  );
};

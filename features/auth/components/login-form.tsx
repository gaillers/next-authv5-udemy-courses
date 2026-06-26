'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { loginUser } from '@/features/auth/actions/login';
import {
  loginSchema,
  type LoginFormValues,
} from '@/lib/validation/auth';

import { AuthForm } from '@/features/auth/components/auth-form';
import { loginFields } from '@/features/auth/config/auth-form-fields';
import { LoginTwoFactorStep } from '@/features/auth/components/login-two-factor-step';
import { Toast } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';

type LoginStep = 'credentials' | 'two-factor';

export const LoginForm = () => {
  const router = useRouter();
  const { toast, showError, showInfo, showSuccess } = useToast();
  const [step, setStep] = useState<LoginStep>('credentials');
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      twoFactorCode: '',
    },
  });
  const email = useWatch({
    control: form.control,
    name: 'email',
  });
  const twoFactorCode = useWatch({
    control: form.control,
    name: 'twoFactorCode',
  });

  const onSubmit = async (values: LoginFormValues) => {
    form.clearErrors('root');

    const result = await loginUser(values);

    if (result?.twoFactorRequired) {
      setStep('two-factor');
      showInfo('Enter your two-factor authentication code.');
      return;
    }

    if (result?.error) {
      showError(result.error);
      return;
    }

    showSuccess('Signed in successfully.');
    router.refresh();
  };

  const resetPasswordHref = email
    ? `/reset-password?email=${encodeURIComponent(email)}`
    : '/reset-password';

  return (
    <>
      {toast && <Toast type={toast.type} message={toast.message} />}

      {step === 'two-factor' ? (
        <LoginTwoFactorStep
          code={twoFactorCode ?? ''}
          form={form}
          onBack={() => {
            form.setValue('twoFactorCode', '');
            setStep('credentials');
          }}
          onSubmit={onSubmit}
        />
      ) : (
        <AuthForm<LoginFormValues>
          title="Login"
          description="Enter your credentials account."
          submitLabel="Login"
          submittingLabel="Signing in..."
          form={form}
          onSubmit={onSubmit}
          fields={loginFields}
          footer={
            <div>
              <div className="text-center text-sm text-muted-foreground mb-2">
                Don&apos;t have an account?{' '}
                <Link
                  href="/register"
                  className="font-medium underline-offset-4 hover:underline"
                >
                  Register
                </Link>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Forgot your password?{' '}
                <Link
                  href={resetPasswordHref}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  Reset my password
                </Link>
              </div>
            </div>
          }
        />
      )}
    </>
  );
};

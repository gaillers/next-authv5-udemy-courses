'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { resetPasswordUser } from '@/features/auth/actions/reset-password';
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/lib/validation/auth';
import { maskEmail } from '@/lib/email/mask-email';

import { AuthForm } from '@/features/auth/components/auth-form';
import { resetPasswordFields } from '@/features/auth/config/auth-form-fields';
import { Toast } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type ResetPasswordFormProps = {
  initialEmail?: string;
};

export const ResetPasswordForm = ({
  initialEmail = '',
}: ResetPasswordFormProps) => {
  const { toast, showError, showSuccess } = useToast();
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: initialEmail,
    },
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    form.clearErrors('root');

    const result = await resetPasswordUser(values);

    if (result?.error) {
      showError(result.error);
      return;
    }

    showSuccess('Password reset request sent.');
    setSentEmail(maskEmail(values.email.trim().toLowerCase()));
  };

  if (sentEmail) {
    return (
      <>
        {toast && <Toast type={toast.type} message={toast.message} />}

        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-zinc-950">
              Email Sent
            </CardTitle>
            <CardDescription>
              If you have an account with us you will receive a password reset
              email at {sentEmail}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Link
              href="/login"
              className="inline-flex w-full justify-center rounded-md bg-zinc-950 px-4 py-3 text-sm font-semibold text-white"
            >
              Back to Login
            </Link>
          </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
      {toast && <Toast type={toast.type} message={toast.message} />}

      <AuthForm<ResetPasswordFormValues>
        title="Reset Password"
        description="Enter your email address to receive a password reset link."
        submitLabel="Send Reset Email"
        submittingLabel="Sending reset email..."
        form={form}
        onSubmit={onSubmit}
        fields={resetPasswordFields}
        footer={
          <div>
            <div className="text-center text-sm text-muted-foreground mb-2">
              Remember your password?{' '}
              <Link
                href="/login"
                className="font-medium underline-offset-4 hover:underline"
              >
                Login
              </Link>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link
                href="/register"
                className="font-medium underline-offset-4 hover:underline"
              >
                Register
              </Link>
            </div>
          </div>
        }
      />
    </>
  );
};

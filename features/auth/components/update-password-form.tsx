'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { updatePasswordUser } from '@/features/auth/actions/update-password';
import {
  type UpdatePasswordFormValues,
  updatePasswordSchema,
} from '@/lib/validation/auth';
import { AuthForm } from '@/features/auth/components/auth-form';
import { updatePasswordFields } from '@/features/auth/config/auth-form-fields';
import { Toast } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type UpdatePasswordFormProps = {
  token: string;
};

export const UpdatePasswordForm = ({ token }: UpdatePasswordFormProps) => {
  const { toast, clearToast, showError } = useToast();
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const form = useForm<UpdatePasswordFormValues>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      token,
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: UpdatePasswordFormValues) => {
    const result = await updatePasswordUser(values);

    if (result?.error) {
      showError(result.error);
      return;
    }

    form.reset({
      token,
      password: '',
      confirmPassword: '',
    });
    clearToast();
    setPasswordUpdated(true);
  };

  if (passwordUpdated) {
    return (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-zinc-950">
            Update Password
          </CardTitle>
          <CardDescription>
            Your password has been updated. Click below to login to your
            account.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Link
            href="/login"
            className="inline-flex w-full justify-center rounded-md bg-zinc-950 px-4 py-3 text-sm font-semibold text-white"
          >
            Login
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {toast && <Toast type={toast.type} message={toast.message} />}

      <AuthForm<UpdatePasswordFormValues>
        title="Update Password"
        description="Create a new password for your account."
        submitLabel="Update Password"
        submittingLabel="Updating password..."
        form={form}
        onSubmit={onSubmit}
        fields={updatePasswordFields}
        footer={
          <Link
            href="/login"
            className="block text-center text-sm font-medium underline-offset-4 hover:underline"
          >
            Back to Login
          </Link>
        }
      />
    </>
  );
};

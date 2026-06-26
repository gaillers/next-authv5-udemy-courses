'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { changePasswordUser } from '@/features/auth/actions/change-password';
import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from '@/lib/validation/auth';
import { AuthForm } from '@/features/auth/components/auth-form';
import { changePasswordFields } from '@/features/auth/config/auth-form-fields';
import { Toast } from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';

export const ChangePasswordForm = () => {
  const { toast, showError, showSuccess } = useToast();
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const onSubmit = async (values: ChangePasswordFormValues) => {
    form.clearErrors('root');

    const result = await changePasswordUser(values);

    if (result?.error) {
      showError(result.error);
      return;
    }

    form.reset();
    showSuccess('Password changed successfully.');
  };

  return (
    <>
      {toast && (
        <Toast type={toast.type} message={toast.message} />
      )}

      <AuthForm<ChangePasswordFormValues>
        title="Change Password"
        description="Update the password for your account."
        submitLabel="Change Password"
        submittingLabel="Changing password..."
        form={form}
        onSubmit={onSubmit}
        fields={changePasswordFields}
        footer={
          <Link
            href="/my-account"
            className="block text-center text-sm font-medium underline-offset-4 hover:underline"
          >
            Back to My Account
          </Link>
        }
      />
    </>
  );
};

import type { AuthFormField } from '@/features/auth/components/auth-form';
import type {
  ChangePasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
  ResetPasswordFormValues,
  UpdatePasswordFormValues,
} from '@/lib/validation/auth';

export const loginFields: AuthFormField<LoginFormValues>[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    autoComplete: 'current-password',
  },
];

export const registerFields: AuthFormField<RegisterFormValues>[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'name@example.com',
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmPassword',
    label: 'Password confirm',
    type: 'password',
    placeholder: 'Confirm password',
    autoComplete: 'new-password',
  },
];

export const changePasswordFields: AuthFormField<ChangePasswordFormValues>[] = [
  {
    name: 'currentPassword',
    label: 'Current Password',
    type: 'password',
    autoComplete: 'current-password',
  },
  {
    name: 'newPassword',
    label: 'New Password',
    type: 'password',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmNewPassword',
    label: 'Confirm New Password',
    type: 'password',
    autoComplete: 'new-password',
  },
];

export const resetPasswordFields: AuthFormField<ResetPasswordFormValues>[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
  },
];

export const updatePasswordFields: AuthFormField<UpdatePasswordFormValues>[] = [
  {
    name: 'password',
    label: 'New Password',
    type: 'password',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm New Password',
    type: 'password',
    autoComplete: 'new-password',
  },
  {
    name: 'token',
    label: 'Reset Token',
    type: 'hidden',
  },
];

import type { UseFormReturn } from 'react-hook-form';

import type { LoginFormValues } from '@/lib/validation/auth';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { InputOtp } from '@/components/ui/input-otp';

type LoginTwoFactorStepProps = {
  code: string;
  form: UseFormReturn<LoginFormValues>;
  onBack: () => void;
  onSubmit: (values: LoginFormValues) => void;
};

export const LoginTwoFactorStep = ({
  code,
  form,
  onBack,
  onSubmit,
}: LoginTwoFactorStepProps) => {
  const isSubmitting = form.formState.isSubmitting;

  return (
    <Card className="w-full max-w-87.5">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Two-Factor Authentication
        </CardTitle>
        <CardDescription>
          Enter the one-time code from your authenticator app.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="space-y-4"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <InputOtp
            className="justify-center"
            disabled={isSubmitting}
            onChange={(value) => form.setValue('twoFactorCode', value)}
            value={code}
          />

          <Button
            className="w-full"
            disabled={isSubmitting || code.length !== 6}
            type="submit"
          >
            {isSubmitting ? 'Signing in...' : 'Verify code'}
          </Button>

          <Button
            className="w-full"
            disabled={isSubmitting}
            onClick={onBack}
            type="button"
            variant="outline"
          >
            Back
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

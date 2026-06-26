import { Button } from '@/components/ui/button';
import { InputOtp } from '@/components/ui/input-otp';

type TwoFactorOtpStepProps = {
  code: string;
  isPending: boolean;
  onBack: () => void;
  onChangeCode: (code: string) => void;
  onConfirm: () => void;
};

export const TwoFactorOtpStep = ({
  code,
  isPending,
  onBack,
  onChangeCode,
  onConfirm,
}: TwoFactorOtpStepProps) => {
  return (
    <div className="space-y-3">
      <div className="border-t border-zinc-200 pt-4">
        <p className="mb-3 text-xs leading-5 text-muted-foreground">
          Please enter the one-time passcode from the Google Authenticator app.
        </p>

        <InputOtp
          className="justify-center"
          disabled={isPending}
          onChange={onChangeCode}
          value={code}
        />
      </div>

      <Button
        className="w-full"
        disabled={isPending || code.length !== 6}
        onClick={onConfirm}
        type="button"
      >
        Submit and activate
      </Button>

      <Button
        className="w-full"
        disabled={isPending}
        onClick={onBack}
        type="button"
        variant="outline"
      >
        Back
      </Button>
    </div>
  );
};

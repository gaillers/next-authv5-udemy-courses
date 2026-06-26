'use client';

import { TwoFactorOtpStep } from '@/features/two-factor-auth/components/two-factor-otp-step';
import { TwoFactorQrStep } from '@/features/two-factor-auth/components/two-factor-qr-step';
import { TwoFactorStatus } from '@/features/two-factor-auth/components/two-factor-status';
import { useTwoFactorAuthSetup } from '@/features/two-factor-auth/hooks/use-two-factor-auth-setup';
import { Button } from '@/components/ui/button';
import { Toast } from '@/components/ui/toast';

type TwoFactorAuthFormProps = {
  twoFactorAuthActivated: boolean;
};

export const TwoFactorAuthForm = ({
  twoFactorAuthActivated,
}: TwoFactorAuthFormProps) => {
  const twoFactorAuth = useTwoFactorAuthSetup(twoFactorAuthActivated);

  return (
    <>
      {twoFactorAuth.toast && (
        <Toast
          type={twoFactorAuth.toast.type}
          message={twoFactorAuth.toast.message}
        />
      )}

      <div className="mt-4">
        <TwoFactorStatus
          isActivated={twoFactorAuth.isTwoFactorAuthActivated}
        />

        {twoFactorAuth.isTwoFactorAuthActivated && (
          <Button
            className="w-full"
            disabled={twoFactorAuth.isPending}
            onClick={twoFactorAuth.disable}
            type="button"
            variant="outline"
          >
            Disable Two-Factor Authentication
          </Button>
        )}

        {!twoFactorAuth.isTwoFactorAuthActivated &&
          twoFactorAuth.step === 'idle' && (
            <Button
              className="w-full"
              disabled={twoFactorAuth.isPending}
              onClick={twoFactorAuth.startSetup}
              type="button"
            >
              Enable Two-Factor Authentication
            </Button>
          )}

        {!twoFactorAuth.isTwoFactorAuthActivated &&
          twoFactorAuth.step === 'scan-qr' && (
            <TwoFactorQrStep
              isPending={twoFactorAuth.isPending}
              onCancel={() => twoFactorAuth.setStep('idle')}
              onContinue={() => twoFactorAuth.setStep('confirm-otp')}
              otpAuthUrl={twoFactorAuth.otpAuthUrl}
            />
          )}

        {!twoFactorAuth.isTwoFactorAuthActivated &&
          twoFactorAuth.step === 'confirm-otp' && (
            <TwoFactorOtpStep
              code={twoFactorAuth.code}
              isPending={twoFactorAuth.isPending}
              onBack={() => twoFactorAuth.setStep('scan-qr')}
              onChangeCode={twoFactorAuth.setCode}
              onConfirm={twoFactorAuth.confirmSetup}
            />
          )}
      </div>
    </>
  );
};

'use client';

import { useState, useTransition } from 'react';

import {
  activateTwoFactorAuth,
  deactivateTwoFactorAuth,
  generateTwoFactorAuthSetup,
} from '@/features/two-factor-auth/actions/two-factor-auth';
import { useToast } from '@/hooks/use-toast';

type TwoFactorStep = 'idle' | 'scan-qr' | 'confirm-otp';

export const useTwoFactorAuthSetup = (twoFactorAuthActivated: boolean) => {
  const [isPending, startTransition] = useTransition();
  const [isTwoFactorAuthActivated, setIsTwoFactorAuthActivated] = useState(
    twoFactorAuthActivated
  );
  const [step, setStep] = useState<TwoFactorStep>('idle');
  const [otpAuthUrl, setOtpAuthUrl] = useState('');
  const [code, setCode] = useState('');
  const { toast, clearToast, showError, showSuccess } = useToast();

  const startSetup = () => {
    clearToast();

    startTransition(async () => {
      const result = await generateTwoFactorAuthSetup();

      if (result.error) {
        showError(result.error);
        return;
      }

      setOtpAuthUrl(result.otpAuthUrl ?? '');
      setStep('scan-qr');
    });
  };

  const confirmSetup = () => {
    clearToast();

    startTransition(async () => {
      const result = await activateTwoFactorAuth({ code });

      if (result.error) {
        showError(result.error);
        return;
      }

      setIsTwoFactorAuthActivated(true);
      setStep('idle');
      setCode('');
      showSuccess('Two-factor authentication enabled.');
    });
  };

  const disable = () => {
    clearToast();

    startTransition(async () => {
      const result = await deactivateTwoFactorAuth();

      if (result.error) {
        showError(result.error);
        return;
      }

      setIsTwoFactorAuthActivated(false);
      setStep('idle');
      setOtpAuthUrl('');
      showSuccess('Two-factor authentication disabled.');
    });
  };

  return {
    code,
    confirmSetup,
    disable,
    isPending,
    isTwoFactorAuthActivated,
    otpAuthUrl,
    setCode,
    setStep,
    startSetup,
    step,
    toast,
  };
};

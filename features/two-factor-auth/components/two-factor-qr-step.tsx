import { QRCodeSVG } from 'qrcode.react';

import { Button } from '@/components/ui/button';

type TwoFactorQrStepProps = {
  isPending: boolean;
  otpAuthUrl: string;
  onCancel: () => void;
  onContinue: () => void;
};

export const TwoFactorQrStep = ({
  isPending,
  otpAuthUrl,
  onCancel,
  onContinue,
}: TwoFactorQrStepProps) => {
  return (
    <div className="space-y-4">
      <p className="text-xs leading-5 text-muted-foreground">
        Scan the QR code below in the Google Authenticator app to activate
        Two-Factor Authentication.
      </p>

      <div className="flex justify-center rounded-lg border border-zinc-200 bg-white p-4">
        {otpAuthUrl ? (
          <QRCodeSVG className="h-40 w-40" level="M" value={otpAuthUrl} />
        ) : (
          <div className="h-40 w-40 rounded-md bg-zinc-100" />
        )}
      </div>

      <Button
        className="w-full"
        disabled={isPending}
        onClick={onContinue}
        type="button"
      >
        I scanned the QR code
      </Button>

      <Button
        className="w-full"
        disabled={isPending}
        onClick={onCancel}
        type="button"
        variant="outline"
      >
        Cancel
      </Button>
    </div>
  );
};

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { TwoFactorAuthForm } from '@/features/two-factor-auth/components/two-factor-auth-form';

type AccountCardProps = {
  email?: string | null;
  twoFactorAuthActivated: boolean;
};

export const AccountCard = ({
  email,
  twoFactorAuthActivated,
}: AccountCardProps) => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold text-zinc-950">
          My Account
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="border-b border-zinc-200 pb-4">
          <p className="text-sm font-semibold text-zinc-950">Email address</p>
          <p className="mt-1 text-base text-zinc-600">{email}</p>
        </div>

        <TwoFactorAuthForm twoFactorAuthActivated={twoFactorAuthActivated} />
      </CardContent>
    </Card>
  );
};

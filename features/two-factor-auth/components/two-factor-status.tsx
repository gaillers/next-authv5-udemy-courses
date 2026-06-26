type TwoFactorStatusProps = {
  isActivated: boolean;
};

export const TwoFactorStatus = ({ isActivated }: TwoFactorStatusProps) => {
  return (
    <div className="mb-3">
      <p className="text-sm font-semibold text-zinc-950">
        Two-Factor Authentication
      </p>
      <p className="mt-1 text-sm text-zinc-600">
        {isActivated
          ? 'Two-factor authentication is enabled.'
          : 'Add an extra layer of security to your account.'}
      </p>
    </div>
  );
};

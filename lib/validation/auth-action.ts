export type AuthActionResult = {
  error?: string;
  success?: boolean;
};

export type LoginActionResult = AuthActionResult & {
  twoFactorRequired?: boolean;
};

export const maskEmail = (email: string) => {
  const [localPart, domain] = email.split('@');

  if (!localPart || !domain) {
    return email;
  }

  const visibleStart = localPart.slice(0, 2);
  const visibleEnd = localPart.length > 4 ? localPart.slice(-1) : '';
  const maskedLength = Math.max(
    localPart.length - visibleStart.length - visibleEnd.length,
    3
  );
  const maskedLocalPart = `${visibleStart}${'*'.repeat(maskedLength)}${visibleEnd}`;

  return `${maskedLocalPart}@${domain}`;
};

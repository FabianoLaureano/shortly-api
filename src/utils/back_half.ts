export const generateBackHalf = (length: number = 5): string => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let backHalf = '';
  for (let i = 0; i < length; i++) {
    backHalf += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return backHalf;
};

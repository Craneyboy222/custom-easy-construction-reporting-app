export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
};

export const convertCurrency = (amount: number, rate: number): number => {
  return amount * rate;
};
export const formatText = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};

export const formatNumber = (number: number, decimals: number = 2): string => {
  return number.toFixed(decimals);
};

export const formatPercentage = (number: number): string => {
  return `${(number * 100).toFixed(2)}%`;
};
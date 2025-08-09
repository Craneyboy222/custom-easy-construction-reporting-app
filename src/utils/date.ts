import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, formatStr: string = 'yyyy-MM-dd'): string => {
  return format(date, formatStr);
};

export const parseDate = (dateString: string): Date => {
  return parseISO(dateString);
};

export const getCurrentDate = (): Date => {
  return new Date();
};
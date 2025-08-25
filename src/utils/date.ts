import { format, parseISO } from 'date-fns';

export const formatDate = (date: string | Date, dateFormat: string = 'yyyy-MM-dd') => {
  return format(typeof date === 'string' ? parseISO(date) : date, dateFormat);
};
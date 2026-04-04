import moment from 'moment';

export const getWeekDates = (date: Date): Date[] => {
  const startOfWeek = moment(date).startOf('isoWeek');
  const weekDates = [];
  
  for (let i = 0; i < 7; i++) {
    weekDates.push(moment(startOfWeek).add(i, 'days').toDate());
  }
  
  return weekDates;
};

export const formatDate = (date: Date, format: string = 'YYYY-MM-DD'): string => {
  return moment(date).format(format);
};

export const getDateRangeLabel = (startDate: Date, endDate: Date): string => {
  const start = moment(startDate).format('MMM D');
  const end = moment(endDate).format('MMM D');
  return `${start} - ${end}`;
};

export const getPreviousDate = (date: Date, days: number = 1): Date => {
  return moment(date).subtract(days, 'days').toDate();
};

export const getNextDate = (date: Date, days: number = 1): Date => {
  return moment(date).add(days, 'days').toDate();
};
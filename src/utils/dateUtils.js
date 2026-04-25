import { format, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns';

export const formatDueDate = (dateStr) => {
  if (!dateStr) return null;
  const date = new Date(dateStr + 'T00:00:00');
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  const diff = differenceInDays(date, new Date());
  if (diff > 0 && diff <= 7) return `In ${diff} days`;
  return format(date, 'MMM d');
};

export const getDueDateStatus = (dateStr) => {
  if (!dateStr) return 'none';
  const date = new Date(dateStr + 'T00:00:00');
  if (isPast(date) && !isToday(date)) return 'overdue';
  if (isToday(date)) return 'today';
  if (isTomorrow(date)) return 'tomorrow';
  const diff = differenceInDays(date, new Date());
  if (diff <= 3) return 'soon';
  return 'normal';
};

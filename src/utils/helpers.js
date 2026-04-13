import { format, differenceInDays, addDays, isPast, isToday } from 'date-fns';

export const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16', 
  '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', 
  '#d946ef', '#f43f5e'
];

export const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export const formatDate = (dateString) => {
  if (!dateString) return '';
  return format(new Date(dateString), 'MMM dd, yyyy');
};

export const getRelativeDays = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const diff = differenceInDays(date, new Date());
  
  if (isToday(date)) return 'Today';
  if (diff > 0) return `In ${diff} day${diff === 1 ? '' : 's'}`;
  if (diff === 0) return 'Today';
  return `${Math.abs(diff)} day${Math.abs(diff) === 1 ? '' : 's'} ago`;
};

export const isOverdue = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  return isPast(date) && !isToday(date);
};

export const calculateNextRevisionDate = (completionDate, difficulty) => {
  const date = new Date(completionDate);
  switch (difficulty?.toLowerCase()) {
    case 'hard': return addDays(date, 1);
    case 'medium': return addDays(date, 3);
    case 'easy': return addDays(date, 7);
    default: return addDays(date, 3);
  }
};

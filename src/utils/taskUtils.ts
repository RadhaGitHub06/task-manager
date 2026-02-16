import type { Priority } from '../types/task';

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case 'Low':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Medium':
      return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'High':
      return 'bg-red-100 text-red-700 border-red-200';
    default:
      return 'bg-neutral-100 text-neutral-700 border-neutral-200';
  }
};

export const getPriorityIcon = (priority: Priority): string => {
  switch (priority) {
    case 'Low':
      return '↓';
    case 'Medium':
      return '→';
    case 'High':
      return '↑';
    default:
      return '•';
  }
};

export const formatDate = (date: Date | null | undefined): string => {
  if (!date) return 'No due date';
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);

  if (d.getTime() === today.getTime()) {
    return 'Today';
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (d.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  }

  const isOverdue = d.getTime() < today.getTime();
  const diff = Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (isOverdue && diff === -1) return 'Yesterday';
  if (isOverdue) return `${Math.abs(diff)} days ago`;
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  return `In ${diff} days`;
};

export const formatDateShort = (date: Date | null | undefined): string => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const isOverdue = (dueDate: Date | null): boolean => {
  if (!dueDate) return false;
  const d = new Date(dueDate);
  const today = new Date();
  d.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return d.getTime() < today.getTime();
};

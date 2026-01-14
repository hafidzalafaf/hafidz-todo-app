import type { Task } from '../types/task';

export const STATUS_COLORS: Record<Task['status'], string> = {
  'Ready to start': 'bg-blue-500',
  'In Progress': 'bg-orange-500',
  'Waiting for review': 'bg-cyan-400',
  'Pending Deploy': 'bg-purple-500',
  'Done': 'bg-green-500',
  'Stuck': 'bg-red-500'
};

export const PRIORITY_COLORS: Record<Task['priority'], string> = {
  'Critical': 'bg-red-500',
  'High': 'bg-purple-500',
  'Medium': 'bg-blue-500',
  'Low': 'bg-gray-500',
  'Best Effort': 'bg-gray-600',
};

export const TYPE_COLORS: Record<Task['type'], string> = {
  'Feature Enhancements': 'bg-pink-400',
  'Bug': 'bg-red-400',
  'Other': 'bg-purple-400'
};
import type { Task } from '../types/task';

export const STATUSES: Task['status'][] = [
  'Ready to start', 
  'In Progress', 
  'Waiting for review', 
  'Pending Deploy', 
  'Done', 
  'Stuck'
];

export const PRIORITIES: Task['priority'][] = [
  'Critical', 
  'High', 
  'Medium', 
  'Low', 
  'Best Effort',
];

export const TYPES: Task['type'][] = [
  'Feature Enhancements', 
  'Bug', 
  'Other'
];
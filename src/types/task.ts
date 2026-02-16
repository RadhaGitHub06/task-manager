export type Priority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'Todo' | 'Doing' | 'Done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date | null;
  tags: string[];
  status: TaskStatus;
  createdAt: Date;
}

export interface TaskInput {
  title: string;
  description: string;
  priority: Priority;
  dueDate: Date | null;
  tags: string[];
}

export interface TaskFilters {
  searchQuery: string;
  priorityFilter: Priority | null;
}

export interface TaskSortOptions {
  sortByDueDate: boolean;
}

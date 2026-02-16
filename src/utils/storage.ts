import type { Task } from '../types/task';

const STORAGE_KEYS = {
  TASKS: 'kanban_tasks',
  AUTH_TOKEN: 'authToken',
  REMEMBER_ME: 'rememberMe',
  USER_EMAIL: 'userEmail',
  ACTIVITY_LOG: 'activity_log',
};

export interface ActivityLogEntry {
  id: string;
  action: 'task_created' | 'task_edited' | 'task_moved' | 'task_deleted';
  taskId: string;
  taskTitle: string;
  details?: string;
  timestamp: Date;
}

export const storageService = {
  // Tasks
  saveTasks: (tasks: Task[]) => {
    try {
      const serialized = JSON.stringify(
        tasks.map((t) => ({
          ...t,
          dueDate: t.dueDate ? t.dueDate.toISOString() : null,
          createdAt: t.createdAt.toISOString(),
        }))
      );
      localStorage.setItem(STORAGE_KEYS.TASKS, serialized);
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  },

  loadTasks: (): Task[] | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (!stored) return null;

      const parsed = JSON.parse(stored);
      return parsed.map((t: any) => ({
        ...t,
        dueDate: t.dueDate ? new Date(t.dueDate) : null,
        createdAt: new Date(t.createdAt),
      }));
    } catch (error) {
      console.error('Failed to load tasks:', error);
      return null;
    }
  },

  clearTasks: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error('Failed to clear tasks:', error);
    }
  },

  // Activity Log
  saveActivityLog: (entries: ActivityLogEntry[]) => {
    try {
      const serialized = JSON.stringify(
        entries.map((e) => ({
          ...e,
          timestamp: e.timestamp.toISOString(),
        }))
      );
      localStorage.setItem(STORAGE_KEYS.ACTIVITY_LOG, serialized);
    } catch (error) {
      console.error('Failed to save activity log:', error);
    }
  },

  loadActivityLog: (): ActivityLogEntry[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ACTIVITY_LOG);
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      return parsed.map((e: any) => ({
        ...e,
        timestamp: new Date(e.timestamp),
      }));
    } catch (error) {
      console.error('Failed to load activity log:', error);
      return [];
    }
  },

  clearActivityLog: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.ACTIVITY_LOG);
    } catch (error) {
      console.error('Failed to clear activity log:', error);
    }
  },

  // Complete reset
  reset: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.TASKS);
      localStorage.removeItem(STORAGE_KEYS.ACTIVITY_LOG);
    } catch (error) {
      console.error('Failed to reset storage:', error);
    }
  },
};

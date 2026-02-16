import { create } from 'zustand';
import type { Task, TaskStatus, Priority, TaskInput, TaskFilters, TaskSortOptions } from '../types/task';
import type { ActivityLogEntry } from '../utils/storage';
import { storageService } from '../utils/storage';

interface TaskStoreState {
  tasks: Task[];
  activityLog: ActivityLogEntry[];
  filters: TaskFilters;
  sortOptions: TaskSortOptions;

  // Task operations
  addTask: (input: TaskInput, status: TaskStatus) => void;
  updateTask: (id: string, input: TaskInput) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newStatus: TaskStatus) => void;

  // Filter and sort operations
  setSearchQuery: (query: string) => void;
  setPriorityFilter: (priority: Priority | null) => void;
  setSortByDueDate: (sort: boolean) => void;

  // Activity log
  addActivityLog: (entry: Omit<ActivityLogEntry, 'id' | 'timestamp'>) => void;
  getActivityLog: () => ActivityLogEntry[];
  clearActivityLog: () => void;

  // Computed operations
  getTasksByStatus: (status: TaskStatus) => Task[];
  getFilteredAndSortedTasks: (status: TaskStatus) => Task[];

  // Persistence
  loadFromStorage: () => void;
  resetBoard: () => void;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const filterAndSortTasks = (
  tasks: Task[],
  filters: TaskFilters,
  sortOptions: TaskSortOptions,
  status: TaskStatus
): Task[] => {
  // Filter by status
  let result = tasks.filter((task) => task.status === status);

  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  // Filter by priority
  if (filters.priorityFilter) {
    result = result.filter((task) => task.priority === filters.priorityFilter);
  }

  // Sort by due date
  if (sortOptions.sortByDueDate) {
    result.sort((a, b) => {
      // Null due dates go to the end
      if (a.dueDate === null && b.dueDate === null) return 0;
      if (a.dueDate === null) return 1;
      if (b.dueDate === null) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });
  }

  return result;
};

export const useTaskStore = create<TaskStoreState>((set, get) => {
  // Initialize with demo data
  const initialTasks: Task[] = [
    {
      id: generateId(),
      title: 'Design login UI',
      description: 'Create a modern and elegant login interface',
      priority: 'High',
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      tags: ['design', 'ui'],
      status: 'Done',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      id: generateId(),
      title: 'Implement drag and drop',
      description: 'Add drag and drop functionality to task board',
      priority: 'High',
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      tags: ['feature', 'development'],
      status: 'Doing',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: generateId(),
      title: 'Add task filtering',
      description: 'Implement search and filter by priority',
      priority: 'Medium',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      tags: ['feature'],
      status: 'Todo',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
      id: generateId(),
      title: 'Write documentation',
      description: 'Create comprehensive documentation for the project',
      priority: 'Low',
      dueDate: null,
      tags: ['documentation'],
      status: 'Todo',
      createdAt: new Date(),
    },
  ];

  return {
    tasks: initialTasks,
    activityLog: [],
    filters: {
      searchQuery: '',
      priorityFilter: null,
    },
    sortOptions: {
      sortByDueDate: true,
    },

    addTask: (input: TaskInput, status: TaskStatus) => {
      const newTask: Task = {
        id: generateId(),
        ...input,
        status,
        createdAt: new Date(),
      };
      set((state) => {
        const newTasks = [...state.tasks, newTask];
        storageService.saveTasks(newTasks);
        return {
          tasks: newTasks,
          activityLog: [
            ...state.activityLog,
            {
              id: `${Date.now()}-${Math.random()}`,
              action: 'task_created',
              taskId: newTask.id,
              taskTitle: newTask.title,
              timestamp: new Date(),
            },
          ],
        };
      });
    },

    updateTask: (id: string, input: TaskInput) => {
      set((state) => {
        const newTasks = state.tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                ...input,
              }
            : task
        );
        const task = newTasks.find((t) => t.id === id);
        storageService.saveTasks(newTasks);
        return {
          tasks: newTasks,
          activityLog: [
            ...state.activityLog,
            {
              id: `${Date.now()}-${Math.random()}`,
              action: 'task_edited',
              taskId: id,
              taskTitle: task?.title || 'Unknown',
              timestamp: new Date(),
            },
          ],
        };
      });
    },

    deleteTask: (id: string) => {
      set((state) => {
        const task = state.tasks.find((t) => t.id === id);
        const newTasks = state.tasks.filter((task) => task.id !== id);
        storageService.saveTasks(newTasks);
        return {
          tasks: newTasks,
          activityLog: [
            ...state.activityLog,
            {
              id: `${Date.now()}-${Math.random()}`,
              action: 'task_deleted',
              taskId: id,
              taskTitle: task?.title || 'Unknown',
              timestamp: new Date(),
            },
          ],
        };
      });
    },

    moveTask: (id: string, newStatus: TaskStatus) => {
      set((state) => {
        const newTasks = state.tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                status: newStatus,
              }
            : task
        );
        const task = newTasks.find((t) => t.id === id);
        storageService.saveTasks(newTasks);
        return {
          tasks: newTasks,
          activityLog: [
            ...state.activityLog,
            {
              id: `${Date.now()}-${Math.random()}`,
              action: 'task_moved',
              taskId: id,
              taskTitle: task?.title || 'Unknown',
              details: `Moved to ${newStatus}`,
              timestamp: new Date(),
            },
          ],
        };
      });
    },

    setSearchQuery: (query: string) => {
      set((state) => ({
        filters: {
          ...state.filters,
          searchQuery: query,
        },
      }));
    },

    setPriorityFilter: (priority: Priority | null) => {
      set((state) => ({
        filters: {
          ...state.filters,
          priorityFilter: priority,
        },
      }));
    },

    setSortByDueDate: (sort: boolean) => {
      set((state) => ({
        sortOptions: {
          ...state.sortOptions,
          sortByDueDate: sort,
        },
      }));
    },

    addActivityLog: (entry: Omit<ActivityLogEntry, 'id' | 'timestamp'>) => {
      set((state) => {
        const newEntry: ActivityLogEntry = {
          ...entry,
          id: `${Date.now()}-${Math.random()}`,
          timestamp: new Date(),
        };
        const newLog = [...state.activityLog, newEntry];
        storageService.saveActivityLog(newLog);
        return { activityLog: newLog };
      });
    },

    getActivityLog: () => {
      return get().activityLog.slice().reverse();
    },

    clearActivityLog: () => {
      set(() => {
        storageService.clearActivityLog();
        return { activityLog: [] };
      });
    },

    getTasksByStatus: (status: TaskStatus) => {
      const state = get();
      return state.tasks.filter((task) => task.status === status);
    },

    getFilteredAndSortedTasks: (status: TaskStatus) => {
      const state = get();
      return filterAndSortTasks(state.tasks, state.filters, state.sortOptions, status);
    },

    loadFromStorage: () => {
      const tasks = storageService.loadTasks();
      const activityLog = storageService.loadActivityLog();
      if (tasks) {
        set({
          tasks,
          activityLog: activityLog || [],
        });
      }
    },

    resetBoard: () => {
      set({
        tasks: initialTasks,
        activityLog: [],
      });
      storageService.reset();
    },
  };
});

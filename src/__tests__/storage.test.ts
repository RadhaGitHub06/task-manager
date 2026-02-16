import { describe, it, expect, beforeEach } from 'vitest';
import { storageService } from '../utils/storage';

describe('Storage Service', () => {
  beforeEach(() => {
    storageService.reset();
  });

  it('should save and load tasks', () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Test Task',
        description: 'Test',
        priority: 'High' as const,
        dueDate: new Date(),
        tags: ['test'],
        status: 'Todo' as const,
        createdAt: new Date(),
      },
    ];

    storageService.saveTasks(mockTasks);
    const loaded = storageService.loadTasks();

    expect(loaded).not.toBeNull();
    expect(loaded?.[0].title).toBe('Test Task');
  });

  it('should save and load activity log', () => {
    const mockLog = [
      {
        id: '1',
        action: 'task_created' as const,
        taskId: '1',
        taskTitle: 'Test',
        timestamp: new Date(),
      },
    ];

    storageService.saveActivityLog(mockLog);
    const loaded = storageService.loadActivityLog();

    expect(loaded).not.toBeNull();
    expect(loaded.length).toBeGreaterThan(0);
  });

  it('should clear tasks', () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Test',
        description: 'Test',
        priority: 'High' as const,
        dueDate: null,
        tags: [],
        status: 'Todo' as const,
        createdAt: new Date(),
      },
    ];

    storageService.saveTasks(mockTasks);
    storageService.clearTasks();
    const loaded = storageService.loadTasks();

    expect(loaded).toBeNull();
  });

  it('should handle corrupted data gracefully', () => {
    // Manually corrupt storage
    localStorage.setItem('kanban_tasks', '{invalid json}');
    
    const loaded = storageService.loadTasks();
    expect(loaded).toBeNull();
  });

  it('should reset all storage', () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Test',
        description: 'Test',
        priority: 'High' as const,
        dueDate: null,
        tags: [],
        status: 'Todo' as const,
        createdAt: new Date(),
      },
    ];

    storageService.saveTasks(mockTasks);
    storageService.reset();

    const tasksLoaded = storageService.loadTasks();
    const logLoaded = storageService.loadActivityLog();

    expect(tasksLoaded).toBeNull();
    expect(logLoaded.length).toBe(0);
  });
});

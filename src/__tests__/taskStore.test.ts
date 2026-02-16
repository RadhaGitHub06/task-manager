import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from '../store/taskStore';

describe('Task Store', () => {
  beforeEach(() => {
    // Reset the store before each test
    useTaskStore.setState({
      tasks: [
        {
          id: '1',
          title: 'Design login UI',
          description: 'Create a modern and elegant login interface',
          priority: 'High',
          dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          tags: ['design', 'ui'],
          status: 'Done',
          createdAt: new Date(),
        },
      ],
      activityLog: [],
      filters: {
        searchQuery: '',
        priorityFilter: null,
      },
      sortOptions: {
        sortByDueDate: true,
      },
    });
  });

  it('should add a task', () => {
    const store = useTaskStore.getState();
    const initialCount = store.tasks.length;

    store.addTask(
      {
        title: 'Test Task',
        description: 'Test Description',
        priority: 'High',
        dueDate: null,
        tags: ['test'],
      },
      'Todo'
    );

    expect(useTaskStore.getState().tasks.length).toBe(initialCount + 1);
    expect(useTaskStore.getState().tasks[useTaskStore.getState().tasks.length - 1].title).toBe('Test Task');
  });

  it('should update a task', () => {
    const store = useTaskStore.getState();
    const taskId = store.tasks[0].id;

    store.updateTask(taskId, {
      title: 'Updated Task',
      description: 'Updated Description',
      priority: 'Low',
      dueDate: null,
      tags: ['updated'],
    });

    const updatedTask = useTaskStore.getState().tasks.find((t) => t.id === taskId);
    expect(updatedTask?.title).toBe('Updated Task');
    expect(updatedTask?.priority).toBe('Low');
  });

  it('should delete a task', () => {
    const store = useTaskStore.getState();
    const initialCount = store.tasks.length;
    const taskId = store.tasks[0].id;

    store.deleteTask(taskId);

    expect(useTaskStore.getState().tasks.length).toBe(initialCount - 1);
    expect(useTaskStore.getState().tasks.find((t) => t.id === taskId)).toBeUndefined();
  });

  it('should move a task to different column', () => {
    const store = useTaskStore.getState();
    const taskId = store.tasks[0].id;
    const originalStatus = store.tasks[0].status;

    store.moveTask(taskId, 'Doing');

    const movedTask = useTaskStore.getState().tasks.find((t) => t.id === taskId);
    expect(movedTask?.status).toBe('Doing');
    expect(movedTask?.status).not.toBe(originalStatus);
  });

  it('should filter tasks by priority', () => {
    const store = useTaskStore.getState();
    
    store.setPriorityFilter('High');
    
    expect(useTaskStore.getState().filters.priorityFilter).toBe('High');
  });

  it('should search for tasks', () => {
    const store = useTaskStore.getState();
    
    store.setSearchQuery('Design');
    
    expect(useTaskStore.getState().filters.searchQuery).toBe('Design');
  });

  it('should add to activity log when task is created', () => {
    const store = useTaskStore.getState();
    const initialCount = store.activityLog.length;

    store.addTask(
      {
        title: 'Activity Test',
        description: 'Test',
        priority: 'Medium',
        dueDate: null,
        tags: [],
      },
      'Todo'
    );

    expect(useTaskStore.getState().activityLog.length).toBeGreaterThan(initialCount);
    const latestActivity = useTaskStore.getState().activityLog[useTaskStore.getState().activityLog.length - 1];
    expect(latestActivity.action).toBe('task_created');
  });

  it('should get filtered and sorted tasks', () => {
    const store = useTaskStore.getState();
    const todoTasks = store.getFilteredAndSortedTasks('Todo');

    expect(Array.isArray(todoTasks)).toBe(true);
  });

  it('should reset board and clear all data', () => {
    const store = useTaskStore.getState();

    store.resetBoard();

    expect(useTaskStore.getState().tasks.length).toBeGreaterThan(0); // Should have demo data
    expect(useTaskStore.getState().activityLog.length).toBe(0);
  });
});

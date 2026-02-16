import { useState, useCallback } from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';
import type { Task, TaskStatus, TaskInput } from '../types/task';
import { TaskModal } from './TaskModal';
import { KanbanColumn } from './KanbanColumn';
import { Input } from './index';

const TASK_STATUSES: TaskStatus[] = ['Todo', 'Doing', 'Done'];
const STATUS_LABELS: Record<TaskStatus, string> = {
  Todo: '📝 To Do',
  Doing: '⚙️ In Progress',
  Done: '✓ Done',
};

export const KanbanBoard = () => {
  const {
    filters,
    sortOptions,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    setSearchQuery,
    setPriorityFilter,
    setSortByDueDate,
    getFilteredAndSortedTasks,
  } = useTaskStore();
  
  const addToast = useToastStore((state) => state.addToast);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();
  const [selectedStatusForNew, setSelectedStatusForNew] = useState<TaskStatus>('Todo');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeTaskId = active.id as string;
    const overDroppableId = over.id as string;

    // Check if it's a valid status drop zone
    if (TASK_STATUSES.includes(overDroppableId as TaskStatus)) {
      const newStatus = overDroppableId as TaskStatus;
      moveTask(activeTaskId, newStatus);
    }
  };

  const handleOpenModal = useCallback(
    (task?: Task, status?: TaskStatus) => {
      if (task) {
        setSelectedTask(task);
      } else if (status) {
        setSelectedStatusForNew(status);
        setSelectedTask(undefined);
      }
      setIsModalOpen(true);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTask(undefined);
  }, []);

  const handleSaveTask = useCallback(
    (input: TaskInput) => {
      if (selectedTask) {
        updateTask(selectedTask.id, input);
        addToast(`Task "${input.title}" updated successfully`, 'success');
      } else {
        addTask(input, selectedStatusForNew);
        addToast(`Task "${input.title}" created successfully`, 'success');
      }
      handleCloseModal();
    },
    [selectedTask, selectedStatusForNew, addTask, updateTask, addToast]
  );

  const handleDeleteTask = useCallback(
    (id: string) => {
      const task = getFilteredAndSortedTasks('Todo').find(t => t.id === id) ||
                   getFilteredAndSortedTasks('Doing').find(t => t.id === id) ||
                   getFilteredAndSortedTasks('Done').find(t => t.id === id);
      deleteTask(id);
      if (task) {
        addToast(`Task "${task.title}" deleted`, 'info');
      }
    },
    [deleteTask, addToast, getFilteredAndSortedTasks]
  );

  const handleMoveTask = useCallback(
    (id: string, newStatus: TaskStatus) => {
      const task = getFilteredAndSortedTasks('Todo').find(t => t.id === id) ||
                   getFilteredAndSortedTasks('Doing').find(t => t.id === id) ||
                   getFilteredAndSortedTasks('Done').find(t => t.id === id);
      
      if (task) {
        moveTask(id, newStatus);
        addToast(`Task "${task.title}" moved to ${newStatus}`, 'success');
      }
    },
    [moveTask, addToast, getFilteredAndSortedTasks]
  );

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      {/* Filters and Search */}
      <div className="mt-4 mb-4 p-5 bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="space-y-4">
          {/* Search */}
          <Input
            placeholder="Search tasks..."
            value={filters.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={
              <svg
                className="w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            }
          />

          {/* Filter and Sort Controls */}
          <div className="flex flex-wrap gap-4 items-center">
            {/* Priority Filter Segment Control */}
            <div className="flex gap-1 p-1 bg-slate-100/50 rounded-full">
              <button
                onClick={() => setPriorityFilter(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filters.priorityFilter === null
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All
              </button>
              {(['Low', 'Medium', 'High'] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() =>
                    setPriorityFilter(filters.priorityFilter === priority ? null : priority)
                  }
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filters.priorityFilter === priority
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {priority}
                </button>
              ))}
            </div>

            {/* Sort by Due Date Toggle */}
            <div className="flex items-center gap-3 ml-auto">
              <label className="text-sm text-slate-600 font-medium">Sort by due date:</label>
              <button
                onClick={() => setSortByDueDate(!sortOptions.sortByDueDate)}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-200 ${
                  sortOptions.sortByDueDate ? 'bg-blue-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    sortOptions.sortByDueDate ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Active Filters Display */}
          {(filters.searchQuery || filters.priorityFilter) && (
            <div className="text-sm text-slate-600 px-3 py-2 bg-slate-50/50 rounded-lg">
              {filters.searchQuery && (
                <span>
                  Results for <span className="font-medium text-slate-700">"{filters.searchQuery}"</span>
                  {filters.priorityFilter && ` • ${filters.priorityFilter} priority`}
                </span>
              )}
              {!filters.searchQuery && filters.priorityFilter && (
                <span>Showing <span className="font-medium text-slate-700">{filters.priorityFilter}</span> priority tasks</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Kanban Board */}
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex-1 w-full min-h-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-10">
          {TASK_STATUSES.map((status) => (
            <KanbanColumn
              key={status}
              status={status}
              title={STATUS_LABELS[status]}
              tasks={getFilteredAndSortedTasks(status)}
              onEditTask={(task) => handleOpenModal(task)}
              onDeleteTask={handleDeleteTask}
              onMoveTask={handleMoveTask}
              onCreateTask={() => handleOpenModal(undefined, status)}
            />
          ))}
        </div>
      </DndContext>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        task={selectedTask}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
};

import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import type { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';
import { Card } from './index';

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onMoveTask: (id: string, newStatus: TaskStatus) => void;
  onCreateTask: () => void;
}

interface DraggableTaskProps {
  task: Task;
  status: TaskStatus;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: TaskStatus) => void;
}

const DraggableTask = ({ task, status, onEdit, onDelete, onMove }: DraggableTaskProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: 'transform 0.2s ease-in-out',
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <div className="flex items-stretch gap-2 group/task">
        {/* Drag Handle - Only this area enables dragging */}
        <div
          {...listeners}
          className="w-1 bg-neutral-300 rounded-l-lg group-hover/task:bg-neutral-400 transition-colors cursor-grab active:cursor-grabbing hover:w-1.5"
          title="Drag to move task"
        />
        <div className="flex-1">
          <TaskCard
            task={task}
            currentStatus={status}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
            isDragging={isDragging}
          />
        </div>
      </div>
    </div>
  );
};

export const KanbanColumn = ({
  status,
  title,
  tasks,
  onEditTask,
  onDeleteTask,
  onMoveTask,
  onCreateTask,
}: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });

  const getStatusColor = (status: TaskStatus): string => {
    switch (status) {
      case 'Todo':
        return 'bg-blue-50/40 border-blue-200/30';
      case 'Doing':
        return 'bg-amber-50/40 border-amber-200/30';
      case 'Done':
        return 'bg-green-50/40 border-green-200/30';
    }
  };

  const getStatusBadgeColor = (status: TaskStatus): string => {
    switch (status) {
      case 'Todo':
        return 'bg-blue-100/80 text-blue-700';
      case 'Doing':
        return 'bg-amber-100/80 text-amber-700';
      case 'Done':
        return 'bg-green-100/80 text-green-700';
    }
  };

  return (
    <Card
      className={`rounded-2xl p-0 flex flex-col h-full min-h-[680px] bg-white/90 backdrop-blur-md border border-slate-200/60 shadow-[0_8px_30px_rgba(15,23,42,0.08)] overflow-hidden ${getStatusColor(status)} ${
        isOver ? 'ring-2 ring-blue-300/60 shadow-[0_8px_40px_rgba(59,130,246,0.15)]' : ''
      }`}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-200/40 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${getStatusBadgeColor(status)}`}>
            {tasks.length}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          onClick={onCreateTask}
          className="w-full px-4 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white/40 hover:bg-white/70 rounded-2xl transition-all duration-200 border border-dashed border-slate-300/60 hover:border-slate-400/80 flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add task
        </motion.button>
      </div>

      {/* Tasks */}
      <div
        ref={setNodeRef}
        className="flex-1 min-h-0 w-full overflow-y-auto p-5 space-y-4 scroll-smooth"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 px-4 py-10 text-center gap-4">
              <div className="text-sm">No tasks yet. Add your first task to get started.</div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={onCreateTask}
                className="w-full max-w-xs px-4 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white/60 hover:bg-white/90 rounded-2xl transition-all duration-200 border border-dashed border-slate-300/70 hover:border-slate-400/90 flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add task
              </motion.button>
            </div>
          ) : (
            tasks.map((task) => (
              <DraggableTask
                key={task.id}
                task={task}
                status={status}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
                onMove={onMoveTask}
              />
            ))
          )}
        </SortableContext>
      </div>
    </Card>
  );
};

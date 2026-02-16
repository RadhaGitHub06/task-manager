import type { Task, TaskStatus } from '../types/task';
import { getPriorityColor, getPriorityIcon, formatDateShort, isOverdue } from '../utils/taskUtils';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TASK_STATUSES: TaskStatus[] = ['Todo', 'Doing', 'Done'];
const STATUS_LABELS: Record<TaskStatus, string> = {
  Todo: '📝 To Do',
  Doing: '⚙️ In Progress',
  Done: '✓ Done',
};

interface TaskCardProps {
  task: Task;
  currentStatus: TaskStatus;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: TaskStatus) => void;
  isDragging?: boolean;
}

export const TaskCard = ({ task, currentStatus, onEdit, onDelete, onMove, isDragging }: TaskCardProps) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showMoveMenu, setShowMoveMenu] = useState(false);
  const moveMenuRef = useRef<HTMLDivElement>(null);

  // Close move menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moveMenuRef.current && !moveMenuRef.current.contains(event.target as Node)) {
        setShowMoveMenu(false);
      }
    };

    if (showMoveMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showMoveMenu]);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    onDelete(task.id);
    setShowDeleteConfirm(false);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onEdit(task);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    // Only trigger if not clicking on action buttons
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    onEdit(task);
  };

  const handleMoveClick = (e: React.MouseEvent, newStatus: TaskStatus) => {
    e.stopPropagation();
    e.preventDefault();
    onMove(task.id, newStatus);
    setShowMoveMenu(false);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`
        bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm
        hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer
        group relative
        ${isDragging ? 'opacity-70 shadow-xl ring-2 ring-blue-300/60 scale-[1.02]' : ''}
      `}
    >
      {/* Action Icons - Top Right */}
      <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* Move Button with Dropdown */}
        <div ref={moveMenuRef} className="relative">
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setShowMoveMenu(!showMoveMenu);
            }}
            className="p-2.5 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors shadow-sm"
            title="Move task to another column"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
          </motion.button>

          {/* Move Dropdown Menu */}
          <AnimatePresence>
            {showMoveMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-slate-200/60 z-40 py-1"
              >
                {TASK_STATUSES.map((status) => (
                  <motion.button
                    key={status}
                    onClick={(e) => handleMoveClick(e, status)}
                    disabled={status === currentStatus}
                    className={`w-full px-4 py-2 text-sm text-left transition-colors ${
                      status === currentStatus
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                    whileHover={status !== currentStatus ? { backgroundColor: '#f8fafc' } : {}}
                  >
                    {STATUS_LABELS[status]}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={handleEditClick}
          className="p-2.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors shadow-sm"
          title="Edit task"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </motion.button>

        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={handleDeleteClick}
          className="p-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors shadow-sm"
          title="Delete task"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </motion.button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg shadow-lg p-6 max-w-sm mx-4"
          >
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4v2m0 4v2m-9-8h18m0-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2h14a2 2 0 002-2v-3"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 text-center mb-2">Delete Task?</h3>
            <p className="text-sm text-neutral-600 text-center mb-6">
              Are you sure you want to delete "<span className="font-medium">{task.title}</span>"? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-lg border border-neutral-200 text-neutral-700 hover:bg-neutral-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Header with priority badge */}
      <div className="flex items-start justify-between mb-3 pr-12">
        <span
          className={`
            inline-flex items-center justify-center w-8 h-8 rounded-lg
            text-sm font-bold border shadow-sm
            ${getPriorityColor(task.priority)}
          `}
        >
          {getPriorityIcon(task.priority)}
        </span>
      </div>

      {/* Title */}
      <h3
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onEdit(task);
        }}
        className="font-semibold text-slate-900 mb-2 cursor-pointer hover:text-slate-700 text-base leading-snug line-clamp-2 transition-colors"
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-slate-600 mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Due Date */}
      {task.dueDate && (
        <div
          className={`
            text-xs font-medium
            ${isOverdue(task.dueDate) ? 'text-red-600' : 'text-slate-500'}
          `}
        >
          📅 {formatDateShort(task.dueDate)}
        </div>
      )}
    </div>
  );
};

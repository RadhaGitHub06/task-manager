import { motion, AnimatePresence } from 'framer-motion';
import type { ActivityLogEntry } from '../utils/storage';
import { Card } from './index';

interface ActivityLogPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activities: ActivityLogEntry[];
  onClear: () => void;
}

export const ActivityLogPanel = ({ isOpen, onClose, activities, onClear }: ActivityLogPanelProps) => {
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'task_created':
        return '➕';
      case 'task_edited':
        return '✏️';
      case 'task_moved':
        return '↔️';
      case 'task_deleted':
        return '🗑️';
      default:
        return '•';
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'task_created':
        return 'Created';
      case 'task_edited':
        return 'Edited';
      case 'task_moved':
        return 'Moved';
      case 'task_deleted':
        return 'Deleted';
      default:
        return 'Updated';
    }
  };

  const formatDateTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    // Format as "Feb 15, 2:30 PM"
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50"
          >
            <Card className="h-full rounded-none p-6 flex flex-col bg-white/95 backdrop-blur-md border-l border-slate-200/60 shadow-[-8px_0_30px_rgba(15,23,42,0.08)]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-900">Activity Log</h2>
                <button
                  onClick={onClose}
                  className="text-slate-500 hover:text-slate-900 text-2xl leading-none transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                {activities.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <svg className="w-16 h-16 text-slate-200 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-slate-500 text-sm text-center">No activities yet</p>
                  </div>
                ) : (
                  activities.map((activity) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-3 bg-slate-50/80 rounded-xl border border-slate-200/60 hover:border-slate-300/80 hover:bg-slate-100/80 transition-all duration-200"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-lg mt-0.5 flex-shrink-0">{getActionIcon(activity.action)}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">
                            {getActionLabel(activity.action)} 
                            <span className="text-slate-600 font-normal"> "{activity.taskTitle}"</span>
                          </p>
                          {activity.details && (
                            <p className="text-xs text-slate-500 mt-1">📍 {activity.details}</p>
                          )}
                          <p className="text-xs text-slate-400 mt-1.5">
                            🕐 {formatDateTime(activity.timestamp)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {activities.length > 0 && (
                <button
                  onClick={onClear}
                  className="w-full px-4 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors"
                >
                  Clear History
                </button>
              )}
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KanbanBoard } from '../components/KanbanBoard';
import { ToastContainer } from '../components/ToastContainer';
import { ActivityLogPanel } from '../components/ActivityLogPanel';
import { ResetBoardModal } from '../components/ResetBoardModal';
import { authService } from '../utils/auth';
import { useTaskStore } from '../store/taskStore';
import { useToastStore } from '../store/toastStore';

export const DashboardPage = () => {
  const navigate = useNavigate();
  const { loadFromStorage, resetBoard, getActivityLog, clearActivityLog } = useTaskStore();
  const addToast = useToastStore((state) => state.addToast);

  const [activityPanelOpen, setActivityPanelOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const activities = getActivityLog();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleResetBoard = () => {
    resetBoard();
    clearActivityLog();
    setResetModalOpen(false);
    addToast('Board has been reset', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gradient-to-b from-[#f8fafc] to-[#eef2f7] flex flex-col relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.08),transparent_55%)]"
      />
      <nav className="border-b border-slate-200/50 bg-white/70 backdrop-blur-md sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1600px] mx-auto w-full px-4 md:px-8 lg:px-12">
          <div className="flex justify-between items-center h-20">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Task Board</h1>
              <p className="text-sm text-slate-500 mt-0.5">Organize and manage your workflow</p>
            </div>
            <div className="flex gap-3 ml-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActivityPanelOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-slate-700 bg-slate-100/80 hover:bg-slate-200/80 transition-colors duration-200"
              >
                📋 Activity
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setResetModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-slate-700 bg-slate-100/80 hover:bg-slate-200/80 transition-colors duration-200"
              >
                ⟲ Reset
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-slate-600 hover:text-slate-900 bg-transparent hover:bg-slate-100/50 transition-colors duration-200"
              >
                ↪ Logout
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-[1600px] mx-auto w-full px-4 md:px-8 lg:px-12 py-6 relative z-10 min-h-0 flex flex-col">
        <KanbanBoard />
      </main>

      <ToastContainer />
      <ActivityLogPanel
        isOpen={activityPanelOpen}
        onClose={() => setActivityPanelOpen(false)}
        activities={activities}
        onClear={() => {
          clearActivityLog();
          addToast('Activity log cleared', 'success');
        }}
      />
      <ResetBoardModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={handleResetBoard}
      />
    </motion.div>
  );
};

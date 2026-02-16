import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card } from './index';

interface ResetBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ResetBoardModal = ({ isOpen, onClose, onConfirm }: ResetBoardModalProps) => {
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <Card className="w-full max-w-md p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/60 shadow-[0_12px_40px_rgba(15,23,42,0.15)]">
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">⚠️</div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Reset Board?</h2>
                <p className="text-slate-600">
                  This will permanently delete all tasks and activity logs. This action cannot be undone.
                </p>
              </div>

              <div className="space-y-3">
                <Button variant="secondary" size="lg" onClick={onClose} className="w-full">
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  Reset All Tasks
                </Button>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

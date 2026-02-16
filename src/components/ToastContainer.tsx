import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '../store/toastStore';

export const ToastContainer = () => {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  const getIconAndColor = (type: string) => {
    switch (type) {
      case 'success':
        return { icon: '✓', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800' };
      case 'error':
        return { icon: '✕', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800' };
      case 'warning':
        return { icon: '!', bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800' };
      default:
        return { icon: 'ℹ', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800' };
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => {
          const { icon, bg, border, text } = getIconAndColor(toast.type);
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
              className={`${bg} ${border} border rounded-lg p-4 flex items-center gap-3 shadow-md`}
            >
              <div className={`${text} font-bold`}>{icon}</div>
              <p className={`${text} text-sm`}>{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                className={`ml-auto ${text} hover:opacity-70`}
              >
                ✕
              </button>
            </motion.div>
          );
        })}
      </div>
    </AnimatePresence>
  );
};

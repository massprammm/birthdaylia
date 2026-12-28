import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './Toast.css';

export default function Toast({ message, type = 'info', onClose, duration = 2400 }) {
  useEffect(() => {
    if (!message || !duration || !onClose) return undefined;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <div className="toast-anchor" role="status" aria-live="polite">
          <motion.div
            key={message}
            className={`toast toast-${type}`}
            initial={{ y: 28, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {message}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, y: -20, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.15 } },
};

export default function Modal({ isOpen, onClose, title, children, footer, maxWidth = '540px' }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="modal-box"
            style={{ maxWidth }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="modal-header">
              <h3 id="modal-title" style={{ fontSize: 'var(--text-lg)' }}>{title}</h3>
              <button
                onClick={onClose}
                className="btn btn-ghost btn-sm"
                aria-label="Close modal"
                style={{ padding: '4px 8px', minHeight: 'unset', fontSize: '20px', fontWeight: 400, border: 'none' }}
              >
                ×
              </button>
            </div>
            <div className="modal-body">{children}</div>
            {footer && <div className="modal-footer">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

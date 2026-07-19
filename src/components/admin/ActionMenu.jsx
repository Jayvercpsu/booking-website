import { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmModal from './ConfirmModal';

export default function ActionMenu({ items }) {
  const [open, setOpen] = useState(false);
  const [confirmItem, setConfirmItem] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleItemClick = (item) => {
    setOpen(false);
    if (item.confirm) {
      setConfirmItem(item);
    } else {
      item.onClick();
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
        className="admin-action-trigger p-1.5 rounded-lg transition-colors"
        aria-label="Open actions"
      >
        <MoreVertical size={16} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="admin-action-dropdown absolute right-0 top-full mt-1 w-40 rounded-xl py-2 overflow-hidden z-50 shadow-xl"
            initial={{ opacity: 0, scale: 0.9, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -5 }}
          >
            {items.map((item, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); handleItemClick(item); }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors ${item.className || 'admin-action-item'}`}
              >
                {item.icon && <item.icon size={16} />}
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={!!confirmItem}
        onClose={() => setConfirmItem(null)}
        onConfirm={() => { confirmItem?.onClick(); setConfirmItem(null); }}
        title={confirmItem?.confirmTitle || 'Confirm'}
        message={confirmItem?.confirmMessage || 'Are you sure you want to proceed?'}
        confirmLabel={confirmItem?.confirmLabel || 'Delete'}
        isDestructive={confirmItem?.isDestructive !== false}
      />
    </div>
  );
}

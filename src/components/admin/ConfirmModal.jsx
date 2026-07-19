import { motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import Button from '../Button';

export default function ConfirmModal({ isOpen, onClose, onConfirm, title = 'Confirm', message = 'Are you sure?', confirmLabel = 'Delete', isDestructive = true }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="relative glass rounded-3xl p-8 max-w-sm w-full text-center"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-brand-white"
        >
          <X size={20} />
        </button>

        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${isDestructive ? 'from-rose to-rose/60' : 'from-cyan to-cyan/60'} mx-auto mb-5 flex items-center justify-center`}>
          <AlertTriangle size={28} className="text-brand-dark" />
        </div>

        <h3 className="text-xl font-display font-bold text-brand-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-8">{message}</p>

        <div className="flex gap-4 justify-center">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => { onConfirm(); onClose(); }} className={isDestructive ? '!bg-rose/20 !text-rose hover:!bg-rose/30' : ''}>
            {confirmLabel}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

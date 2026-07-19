import { motion } from 'framer-motion';
import { LogOut, X } from 'lucide-react';
import Button from '../Button';

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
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

        <div className="w-16 h-16 rounded-full bg-rose/15 mx-auto mb-5 flex items-center justify-center">
          <LogOut size={28} className="admin-logout-icon" />
        </div>

        <h3 className="text-xl font-display font-bold text-brand-white mb-2">Logout</h3>
        <p className="text-gray-400 text-sm mb-8">Are you sure you want to logout?</p>

        <div className="flex gap-4 justify-center">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onConfirm} className="!bg-rose/20 !text-rose hover:!bg-rose/30">
            Logout
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

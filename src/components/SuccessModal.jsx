import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, ExternalLink, Mail } from 'lucide-react';
import Button from './Button';
import { COMPANY } from '../utils/constants';
import { useEffect } from 'react';

export default function SuccessModal({ isOpen, onClose, onBookAnother }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative glass rounded-3xl p-8 md:p-12 max-w-md w-full text-center"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-brand-white"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <motion.div
              className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan to-lime mx-auto mb-6 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
            >
              <motion.div
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <CheckCircle size={40} className="text-brand-dark" />
              </motion.div>
            </motion.div>

            <motion.h3
              className="text-2xl md:text-3xl font-display font-bold text-brand-white mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Booking Submitted!
            </motion.h3>

            <motion.p
              className="text-gray-400 mb-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Thank you for choosing {COMPANY.name}. We will review your booking and get back to you within 24 hours.
            </motion.p>
            <motion.p
              className="text-gray-400 text-sm mb-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              Need to cancel or modify? Reply to your confirmation email{' '}
              <a href={`mailto:${COMPANY.email}`} className="text-cyan hover:underline inline-flex items-center gap-1">
                <Mail size={14} /> {COMPANY.email}
              </a>{' '}
              or message us on{' '}
              <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline inline-flex items-center gap-1">
                <ExternalLink size={14} /> Facebook Messenger
              </a>.
            </motion.p>

            <motion.div
              className="flex gap-4 justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button variant="secondary" onClick={onClose}>
                Close
              </Button>
              <Button onClick={onBookAnother}>
                Book Another
              </Button>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

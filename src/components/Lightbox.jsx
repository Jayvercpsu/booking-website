import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function Lightbox({ images, currentIndex, isOpen, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || !images[currentIndex]) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] grid place-items-center bg-black/80 px-4 py-16 backdrop-blur-sm sm:px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-brand-dark/80 text-white shadow-lg shadow-black/30 ring-1 ring-white/15 transition-colors hover:bg-cyan hover:text-brand-dark sm:right-6 sm:top-6"
          aria-label="Close lightbox"
        >
          <X size={22} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="fixed left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark/70 text-white ring-1 ring-white/10 transition-colors hover:text-cyan sm:left-6 sm:h-12 sm:w-12"
          aria-label="Previous image"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="fixed right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark/70 text-white ring-1 ring-white/10 transition-colors hover:text-cyan sm:right-6 sm:h-12 sm:w-12"
          aria-label="Next image"
        >
          <ChevronRight size={28} />
        </button>

        <motion.div
          key={currentIndex}
          className="max-h-full w-full max-w-5xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={images[currentIndex].src}
            alt={`Gallery ${images[currentIndex].category}`}
            className="mx-auto max-h-[72vh] w-auto max-w-full rounded-xl object-contain sm:max-h-[78vh] sm:rounded-2xl"
          />
          <p className="text-center text-cyan text-sm mt-4 font-medium">
            {images[currentIndex].category} — {currentIndex + 1} / {images.length}
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

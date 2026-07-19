import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const EVENT_TYPES = ['Wedding', 'Corporate', 'Concert', 'Birthday', 'Festival', 'School Event', 'Gala', 'Other'];

export default function ReviewModal({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [eventType, setEventType] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const reset = () => {
    setName('');
    setEmail('');
    setRating(0);
    setHover(0);
    setEventType('');
    setContent('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !rating || !eventType || !content.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    setSubmitting(true);
    const review = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      rating,
      content: content.trim(),
      eventType,
      avatar: '',
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
    };
    setTimeout(() => {
      onSubmit(review);
      reset();
      setSubmitting(false);
      onClose();
      toast.success('Thank you! Your review is pending approval.');
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 pb-4 border-b border-brand-border/50">
              <h2 className="text-xl font-display font-bold text-brand-white">Write a Review</h2>
              <button onClick={onClose} className="p-1.5 rounded-lg text-gray-500 hover:text-brand-white hover:bg-brand-dark2/50 transition-all">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white placeholder-gray-500 focus:outline-none focus:border-cyan/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white placeholder-gray-500 focus:outline-none focus:border-cyan/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Rating *</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        size={28}
                        className={`transition-colors ${
                          star <= (hover || rating)
                            ? 'text-amber fill-amber'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Event Type *</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white focus:outline-none focus:border-cyan/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Select event type</option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Review *</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Share your experience..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white placeholder-gray-500 focus:outline-none focus:border-cyan/50 transition-colors resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl glass text-gray-400 hover:text-brand-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 disabled:opacity-50 transition-all"
                >
                  <Send size={16} />
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

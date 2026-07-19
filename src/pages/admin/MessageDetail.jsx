import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Calendar, User } from 'lucide-react';
import { mockMessages } from '../../utils/mockData';
import ConfirmModal from '../../components/admin/ConfirmModal';
import toast from 'react-hot-toast';

export default function MessageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const message = mockMessages.find((m) => m.id === Number(id));

  if (!message) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-400">Message not found</p>
        <button onClick={() => navigate('/admin/messages')} className="text-cyan mt-4 hover:underline">
          Back to Messages
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    toast.success('Message deleted');
    navigate('/admin/messages');
  };

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/admin/messages')}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        Back to Messages
      </button>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">{message.subject}</h1>
          <p className="text-gray-400 text-sm mt-1">Message #{message.id}</p>
        </div>
        <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${message.read ? 'bg-gray-500/10 text-gray-400' : 'bg-cyan/10 text-cyan'}`}>
          {message.read ? 'Read' : 'New'}
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-xs font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <User size={14} /> Sender
          </h3>
          <p className="text-brand-white font-semibold">{message.name}</p>
          <p className="text-gray-400 text-sm mt-1">{message.email}</p>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-xs font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <Mail size={14} /> Subject
          </h3>
          <p className="text-brand-white">{message.subject}</p>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xs font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <Calendar size={14} /> Date
          </h3>
          <p className="text-brand-white">{message.date}</p>
        </motion.div>
      </div>

      <motion.div
        className="glass rounded-2xl p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-sm font-semibold text-brand-white mb-4">Message</h3>
        <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{message.message}</p>
      </motion.div>

      <motion.div
        className="flex gap-4 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <button
          onClick={() => setShowConfirm(true)}
          className="px-6 py-2.5 rounded-xl bg-rose/10 text-rose text-sm font-semibold hover:bg-rose/20 transition-colors"
        >
          Delete Message
        </button>
      </motion.div>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Message"
        confirmMessage="Are you sure you want to delete this message? This action cannot be undone."
      />
    </div>
  );
}

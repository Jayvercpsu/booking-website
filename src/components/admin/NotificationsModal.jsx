import { motion } from 'framer-motion';
import { Bell, X, CheckCheck, Trash2 } from 'lucide-react';

export default function NotificationsModal({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onDeleteAll,
  onMarkRead,
}) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="absolute top-16 right-6 w-full max-w-lg max-h-[70vh] glass rounded-3xl flex flex-col overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -10 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      >
        <div className="flex items-center justify-between p-6 border-b border-brand-border">
          <div className="flex items-center gap-3">
            <Bell size={22} className="text-cyan" />
            <h3 className="text-lg font-display font-bold text-brand-white">Notifications</h3>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-cyan/20 text-cyan text-xs font-semibold">
                {unreadCount} new
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-brand-white">
            <X size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 px-6 py-3 border-b border-brand-border/50">
          <button
            onClick={onMarkAllRead}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan transition-colors"
          >
            <CheckCheck size={14} />
            Mark All Read
          </button>
          <button
            onClick={onDeleteAll}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-rose transition-colors"
          >
            <Trash2 size={14} />
            Delete All
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-gray-500 text-sm">No notifications</div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => onMarkRead(n.id)}
                className={`px-6 py-4 border-b border-brand-border/30 cursor-pointer transition-colors hover:bg-brand-dark2/30 ${
                  !n.read ? 'bg-cyan/5 border-l-2 border-l-cyan' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-sm font-semibold ${n.read ? 'text-gray-400' : 'text-brand-white'}`}>
                      {n.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{n.time}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}

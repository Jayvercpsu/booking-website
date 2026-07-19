import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Check, X, Trash2, Eye } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockReviews } from '../../utils/mockData';
import toast from 'react-hot-toast';

const statusBadge = (status) => {
  const map = {
    approved: 'bg-emerald-500/10 text-emerald-400',
    pending: 'bg-amber/10 text-amber',
    rejected: 'bg-rose-500/10 text-rose',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

const statusIcon = {
  approved: Check,
  pending: Eye,
  rejected: X,
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState(mockReviews);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [viewTarget, setViewTarget] = useState(null);

  const handleDelete = (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    setDeleteTarget(null);
    toast.success('Review deleted');
  };

  const handleStatus = (id, status) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    setViewTarget(null);
    toast.success(`Review ${status}`);
  };

  const columns = [
    { accessor: 'name', header: 'Name' },
    { accessor: 'email', header: 'Email' },
    {
      accessor: 'rating',
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < row.rating ? 'text-amber fill-amber' : 'text-gray-600'}
            />
          ))}
        </div>
      ),
    },
    {
      accessor: 'content',
      header: 'Review',
      render: (row) => (
        <span className="text-gray-400 truncate block max-w-[200px]">
          {row.content}
        </span>
      ),
    },
    { accessor: 'eventType', header: 'Event' },
    {
      accessor: 'status',
      header: 'Status',
      render: (row) => {
        const StatusIcon = statusIcon[row.status] || Eye;
        return (
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(row.status)}`}>
            <StatusIcon size={12} />
            {row.status}
          </span>
        );
      },
    },
    { accessor: 'submittedAt', header: 'Date' },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <Star size={28} className="text-amber" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Reviews</h1>
          <p className="text-gray-400 text-sm mt-1">Manage customer reviews and testimonials</p>
        </div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={reviews}
          pageSize={10}
          searchPlaceholder="Search by name, email, or content..."
          actions={(row) => (
            <ActionMenu
              items={[
                { label: 'View', icon: Eye, onClick: () => setViewTarget(row) },
                ...(row.status !== 'approved' ? [{ label: 'Approve', icon: Check, onClick: () => handleStatus(row.id, 'approved'), className: 'admin-action-item' }] : []),
                ...(row.status !== 'rejected' ? [{ label: 'Reject', icon: X, onClick: () => handleStatus(row.id, 'rejected'), className: 'admin-action-item' }] : []),
                { label: 'Delete', icon: Trash2, onClick: () => setDeleteTarget(row.id), className: 'admin-action-danger' },
              ]}
            />
          )}
        />
      </motion.div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => handleDelete(deleteTarget)}
        title="Delete Review"
        message="Are you sure you want to delete this review? This action cannot be undone."
      />

      {viewTarget && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setViewTarget(null)}
        >
          <motion.div
            className="glass rounded-2xl w-full max-w-lg p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {viewTarget.avatar ? (
                  <img src={viewTarget.avatar} alt={viewTarget.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan/30 to-lime/30 flex items-center justify-center text-brand-white font-bold text-sm">
                    {viewTarget.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                )}
                <div>
                  <p className="text-brand-white font-semibold">{viewTarget.name}</p>
                  <p className="text-gray-500 text-xs">{viewTarget.email}</p>
                </div>
              </div>
              <button
                onClick={() => setViewTarget(null)}
                className="p-1.5 rounded-lg text-gray-500 hover:text-brand-white hover:bg-brand-dark2/50 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < viewTarget.rating ? 'text-amber fill-amber' : 'text-gray-600'}
                />
              ))}
              <span className="text-sm text-gray-400 ml-2">{viewTarget.eventType}</span>
            </div>

            <p className="text-gray-300 leading-relaxed mb-4">{viewTarget.content}</p>

            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(viewTarget.status)}`}>
                {viewTarget.status}
              </span>
              <span className="text-xs text-gray-500">{viewTarget.submittedAt}</span>
            </div>

            {viewTarget.status === 'pending' && (
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-brand-border/50">
                <button
                  onClick={() => handleStatus(viewTarget.id, 'approved')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/20 transition-all"
                >
                  <Check size={16} />
                  Approve
                </button>
                <button
                  onClick={() => handleStatus(viewTarget.id, 'rejected')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/10 text-rose-400 text-sm font-semibold hover:bg-rose-500/20 transition-all"
                >
                  <X size={16} />
                  Reject
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

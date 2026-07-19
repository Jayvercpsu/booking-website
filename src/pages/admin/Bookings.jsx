import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarCheck, Eye, Trash2, Pencil, X } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockBookings } from '../../utils/mockData';
import toast from 'react-hot-toast';

const statusBadge = (status) => {
  const map = {
    confirmed: 'bg-cyan/10 text-cyan',
    pending: 'bg-amber/10 text-amber',
    cancelled: 'bg-rose/10 text-rose',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 0 }).format(amount);

export default function Bookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState(mockBookings);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [editStatus, setEditStatus] = useState('');

  const handleDelete = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    setDeleteTarget(null);
    toast.success('Booking deleted');
  };

  const handleEditStatus = () => {
    const booking = bookings.find((b) => b.id === editTarget.id);
    if (booking) {
      booking.status = editStatus;
      setBookings([...bookings]);
      toast.success(`Booking #${booking.id} status updated to ${editStatus}`);
    }
    setEditTarget(null);
  };

  const columns = [
    { accessor: 'id', header: 'ID' },
    { accessor: 'customerName', header: 'Customer' },
    { accessor: 'eventName', header: 'Event' },
    { accessor: 'eventDate', header: 'Date' },
    {
      accessor: 'amount',
      header: 'Amount',
      render: (row) => formatCurrency(row.amount),
    },
    {
      accessor: 'status',
      header: 'Status',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(row.status)}`}>
          {row.status}
        </span>
      ),
    },
  ];

  const handleView = (row) => {
    navigate(`/admin/bookings/${row.id}`);
  };

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <CalendarCheck size={28} className="text-cyan" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Bookings</h1>
          <p className="text-gray-400 text-sm mt-1">Manage all customer bookings</p>
        </div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={bookings}
          pageSize={8}
          searchPlaceholder="Search by name, event, or email..."
          onRowClick={(row) => navigate(`/admin/bookings/${row.id}`)}
          actions={(row) => (
            <ActionMenu
              items={[
                { label: 'View', icon: Eye, onClick: () => navigate(`/admin/bookings/${row.id}`) },
                { label: 'Edit', icon: Pencil, onClick: () => { setEditTarget(row); setEditStatus(row.status); } },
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
        title="Delete Booking"
        message="Are you sure you want to delete this booking? This action cannot be undone."
      />

      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setEditTarget(null)}
          />
          <motion.div
            className="relative glass rounded-3xl p-8 max-w-md w-full"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          >
            <button
              onClick={() => setEditTarget(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 transition-colors text-gray-400 hover:text-brand-white"
            >
              <X size={20} />
            </button>

            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan to-lime mx-auto mb-5 flex items-center justify-center">
              <Pencil size={24} className="text-brand-dark" />
            </div>

            <h3 className="text-xl font-display font-bold text-brand-white text-center mb-1">
              Edit Booking Status
            </h3>
            <p className="text-gray-400 text-sm text-center mb-6">
              #{editTarget.id} &middot; {editTarget.eventName}
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <span className="text-gray-500 text-xs block mb-1">Customer</span>
                <span className="text-brand-white text-sm">{editTarget.customerName}</span>
              </div>
              <div>
                <span className="text-gray-500 text-xs block mb-1">Current Status</span>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(editTarget.status)}`}>
                  {editTarget.status}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">New Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setEditTarget(null)}
                className="px-6 py-2.5 rounded-xl border border-brand-border text-gray-400 hover:text-brand-white hover:bg-brand-dark2/50 transition-all text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleEditStatus}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

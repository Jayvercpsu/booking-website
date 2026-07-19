import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarCheck, Eye, Trash2 } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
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

  const handleDelete = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    toast.success('Booking deleted');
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
                { label: 'Delete', icon: Trash2, onClick: () => handleDelete(row.id), confirm: true, confirmTitle: 'Delete Booking', confirmMessage: 'Are you sure you want to delete this booking? This action cannot be undone.', className: 'admin-action-danger' },
              ]}
            />
          )}
        />
      </motion.div>
    </div>
  );
}

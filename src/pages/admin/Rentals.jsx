import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Eye, Trash2, Plus } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockRentals } from '../../utils/mockData';
import toast from 'react-hot-toast';

const statusBadge = (status) => {
  const map = {
    available: 'bg-emerald-500/10 text-emerald-400',
    rented: 'bg-cyan/10 text-cyan',
    maintenance: 'bg-amber-500/10 text-amber',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

export default function AdminRentals() {
  const navigate = useNavigate();
  const location = useLocation();
  const [rentals, setRentals] = useState(mockRentals);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (location.state?.newRental) {
      setRentals((prev) => [location.state.newRental, ...prev]);
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  const handleDelete = (id) => {
    setRentals((prev) => prev.filter((r) => r.id !== id));
    setDeleteTarget(null);
    toast.success('Rental item deleted');
  };

  const columns = [
    {
      accessor: 'image',
      header: 'Image',
      render: (row) => (
        <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />
      ),
    },
    { accessor: 'name', header: 'Name' },
    { accessor: 'category', header: 'Category' },
    {
      accessor: 'pricePerDay',
      header: 'Price/Day',
      render: (row) => `₱${row.pricePerDay.toLocaleString()}`,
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

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Package size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Manage Rentals</h1>
            <p className="text-gray-400 text-sm mt-1">Manage rental equipment inventory</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/admin/rentals/add')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          Add Rental
        </button>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={rentals}
          pageSize={10}
          searchPlaceholder="Search by name or category..."
          actions={(row) => (
            <ActionMenu
              items={[
                { label: 'View', icon: Eye, onClick: () => navigate(`/admin/rentals/${row.id}`) },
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
        title="Delete Rental Item"
        message="Are you sure you want to delete this rental item?"
      />
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Trash2 } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import { mockRentals } from '../../utils/mockData';
import toast from 'react-hot-toast';

export default function AdminRentals() {
  const [rentals, setRentals] = useState(mockRentals);

  const handleDelete = (id) => {
    setRentals((prev) => prev.filter((r) => r.id !== id));
    toast.success('Rental item deleted');
  };

  const statusBadge = (status) => {
    const map = {
      available: 'bg-emerald-500/10 text-emerald-400',
      rented: 'bg-cyan/10 text-cyan',
      maintenance: 'bg-amber-500/10 text-amber',
    };
    return map[status] || 'bg-gray-500/10 text-gray-400';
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
      <div className="flex items-center gap-3 mb-8">
        <Package size={28} className="text-cyan" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Manage Rentals</h1>
          <p className="text-gray-400 text-sm mt-1">Manage rental equipment inventory</p>
        </div>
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
                { label: 'Delete', icon: Trash2, onClick: () => handleDelete(row.id), confirm: true, confirmTitle: 'Delete Rental Item', confirmMessage: 'Are you sure?', className: 'admin-action-danger' },
              ]}
            />
          )}
        />
      </motion.div>
    </div>
  );
}

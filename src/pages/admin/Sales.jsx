import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Trash2, Plus } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockSales } from '../../utils/mockData';
import toast from 'react-hot-toast';

const typeBadge = (type) =>
  type === 'package'
    ? 'bg-amber/10 text-amber'
    : 'bg-cyan/10 text-cyan';

const stockBadge = (status) => {
  const map = {
    'in-stock': 'bg-emerald-500/10 text-emerald-400',
    'low-stock': 'bg-amber-500/10 text-amber',
    'out-of-stock': 'bg-rose-500/10 text-rose',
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
  {
    accessor: 'type',
    header: 'Type',
    render: (row) => (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeBadge(row.type)}`}>
        {row.type}
      </span>
    ),
  },
  { accessor: 'category', header: 'Category' },
  {
    accessor: 'price',
    header: 'Price',
    render: (row) => `₱${row.price.toLocaleString()}`,
  },
  {
    accessor: 'stock',
    header: 'Stock',
    render: (row) => (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${stockBadge(row.status)}`}>
        {row.status === 'in-stock' ? row.stock : row.status === 'low-stock' ? `${row.stock} left` : 'Out'}
      </span>
    ),
  },
];

export default function AdminSales() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sales, setSales] = useState(mockSales);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (location.state?.newProduct) {
      setSales((prev) => [location.state.newProduct, ...prev]);
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  const handleDelete = (id) => {
    setSales((prev) => prev.filter((s) => s.id !== id));
    setDeleteTarget(null);
    toast.success('Product deleted');
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <ShoppingBag size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Manage Sales</h1>
            <p className="text-gray-400 text-sm mt-1">Manage products and packages for sale</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/admin/sales/add')}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={sales}
          pageSize={10}
          searchPlaceholder="Search by name or category..."
          onRowClick={(row) => navigate(`/admin/sales/${row.id}`)}
          actions={(row) => (
            <ActionMenu
              items={[
                { label: 'View', icon: Eye, onClick: () => navigate(`/admin/sales/${row.id}`) },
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
        title="Delete Product"
        message="Are you sure you want to delete this product?"
      />
    </div>
  );
}

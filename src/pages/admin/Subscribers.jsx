import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Download, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockSubscribers } from '../../utils/mockData';
import toast from 'react-hot-toast';

export default function Subscribers() {
  const [subscribers, setSubscribers] = useState(mockSubscribers);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = (id) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
    setDeleteTarget(null);
    toast.success('Subscriber deleted');
  };

  const columns = [
    { accessor: 'id', header: 'ID' },
    { accessor: 'email', header: 'Email' },
    { accessor: 'subscribedAt', header: 'Subscribed Date' },
    {
      accessor: 'status',
      header: 'Status',
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            row.status === 'active'
              ? 'bg-cyan/10 text-cyan'
              : 'bg-rose/10 text-rose'
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  const handleExport = () => {
    const data = subscribers.map((s) => ({
      ID: s.id,
      Email: s.email,
      'Subscribed Date': s.subscribedAt,
      Status: s.status,
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Subscribers');
    XLSX.writeFile(wb, `subscribers_export.xlsx`);
    toast.success('Subscribers exported to Excel');
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Users size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Subscribers</h1>
            <p className="text-gray-400 text-sm mt-1">Manage newsletter subscribers</p>
          </div>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan/10 text-cyan text-sm font-semibold hover:bg-cyan/20 transition-colors"
        >
          <Download size={18} />
          Export to Excel
        </button>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={subscribers}
          pageSize={10}
          searchPlaceholder="Search by email..."
          actions={(row) => (
            <ActionMenu
              items={[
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
        title="Delete Subscriber"
        message="Are you sure you want to delete this subscriber? This action cannot be undone."
      />
    </div>
  );
}

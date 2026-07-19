import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Eye, Trash2 } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import ActionMenu from '../../components/admin/ActionMenu';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { mockMessages } from '../../utils/mockData';
import toast from 'react-hot-toast';

export default function Messages() {
  const [messages, setMessages] = useState(mockMessages);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setDeleteTarget(null);
    toast.success('Message deleted');
  };

  const columns = [
    { accessor: 'name', header: 'Name' },
    { accessor: 'email', header: 'Email' },
    { accessor: 'phone', header: 'Phone' },
    { accessor: 'subject', header: 'Subject' },
    { accessor: 'date', header: 'Date' },
    {
      accessor: 'read',
      header: 'Status',
      render: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${row.read ? 'bg-gray-500/10 text-gray-400' : 'bg-cyan/10 text-cyan'}`}>
          {row.read ? 'Read' : 'New'}
        </span>
      ),
    },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <MessageSquare size={28} className="text-cyan" />
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">Messages</h1>
          <p className="text-gray-400 text-sm mt-1">Contact form submissions from the website</p>
        </div>
      </div>

      <motion.div
        className="glass rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <DataTable
          columns={columns}
          data={messages}
          pageSize={8}
          searchPlaceholder="Search by name, email, or subject..."
          onRowClick={(row) => navigate(`/admin/messages/${row.id}`)}
          actions={(row) => (
            <ActionMenu
              items={[
                { label: 'View', icon: Eye, onClick: () => navigate(`/admin/messages/${row.id}`) },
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
        title="Delete Message"
        message="Are you sure you want to delete this message? This action cannot be undone."
      />
    </div>
  );
}

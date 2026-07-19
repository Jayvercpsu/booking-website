import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Calendar } from 'lucide-react';
import DataTable from '../../components/admin/DataTable';
import { useUserAuth } from '../../context/UserAuthContext';

export default function AdminUsers() {
  const { users, userBookings } = useUserAuth();

  const tableData = useMemo(() => {
    return users.map((user) => {
      const bookingCount = userBookings.filter((b) => b.userEmail === user.email).length;
      const confirmedBookings = userBookings.filter(
        (b) => b.userEmail === user.email && b.status === 'confirmed'
      ).length;
      return {
        ...user,
        bookingCount,
        confirmedBookings,
      };
    });
  }, [users, userBookings]);

  const columns = [
    {
      header: 'Name',
      accessor: 'name',
      sortable: true,
      searchable: true,
      render: (value) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center border border-cyan/20">
            <span className="text-sm font-bold text-cyan">
              {value.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </span>
          </div>
          <span className="font-medium text-brand-white">{value}</span>
        </div>
      ),
    },
    {
      header: 'Email',
      accessor: 'email',
      sortable: true,
      searchable: true,
      render: (value) => (
        <span className="text-gray-400">{value}</span>
      ),
    },
    {
      header: 'Registered',
      accessor: 'createdAt',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2 text-gray-400">
          <Calendar size={14} className="text-cyan" />
          {value}
        </div>
      ),
    },
    {
      header: 'Bookings',
      accessor: 'bookingCount',
      sortable: true,
      align: 'center',
      render: (value, row) => (
        <div className="flex items-center justify-center gap-2">
          <span className="font-semibold text-brand-white">{value}</span>
          {row.confirmedBookings > 0 && (
            <span className="text-xs text-cyan">({row.confirmedBookings} confirmed)</span>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <UserCheck size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Users</h1>
            <p className="text-gray-400 text-sm mt-1">Manage registered users</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <DataTable
          columns={columns}
          data={tableData}
          itemsPerPage={10}
        />
      </motion.div>
    </div>
  );
}

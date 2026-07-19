import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CalendarCheck, User, MapPin, Clock, DollarSign, Monitor } from 'lucide-react';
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

export default function BookingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find((b) => b.id === Number(id));
  const [status, setStatus] = useState(booking?.status || 'pending');

  if (!booking) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-400">Booking not found</p>
        <button onClick={() => navigate('/admin/bookings')} className="text-cyan mt-4 hover:underline">
          Back to Bookings
        </button>
      </div>
    );
  }

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    booking.status = newStatus;
    toast.success(`Booking status updated to ${newStatus}`);
  };

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/admin/bookings')}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        Back to Bookings
      </button>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-brand-white">{booking.eventName}</h1>
          <p className="text-gray-400 text-sm mt-1">Booking #{booking.id}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${statusBadge(status)}`}>
            {status}
          </span>
          <select
            value={status}
            onChange={handleStatusChange}
            className="px-4 py-2 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
          >
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <User size={16} /> Customer Information
          </h3>
          <div className="space-y-3">
            <div>
              <span className="text-gray-500 text-xs block">Name</span>
              <span className="text-brand-white">{booking.customerName}</span>
            </div>
            <div>
              <span className="text-gray-500 text-xs block">Email</span>
              <span className="text-brand-white">{booking.email}</span>
            </div>
            <div>
              <span className="text-gray-500 text-xs block">Phone</span>
              <span className="text-brand-white">{booking.phone}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <CalendarCheck size={16} /> Event Information
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-gray-500 mt-0.5" />
              <div>
                <span className="text-gray-500 text-xs block">Location</span>
                <span className="text-brand-white">{booking.location}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-gray-500 mt-0.5" />
              <div>
                <span className="text-gray-500 text-xs block">Date</span>
                <span className="text-brand-white">{booking.eventDate}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <DollarSign size={16} className="text-gray-500 mt-0.5" />
              <div>
                <span className="text-gray-500 text-xs block">Amount</span>
                <span className="text-brand-white font-semibold">{formatCurrency(booking.amount)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="md:col-span-2 glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan mb-4 flex items-center gap-2">
            <Monitor size={16} /> Selected Services
          </h3>
          <div className="flex flex-wrap gap-2">
            {booking.services.map((s) => (
              <span key={s} className="px-4 py-2 rounded-xl bg-cyan/10 text-cyan text-sm font-medium">
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {booking.notes && (
          <motion.div
            className="md:col-span-2 glass rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan mb-2">Notes</h3>
            <p className="text-gray-400">{booking.notes}</p>
          </motion.div>
        )}

        <motion.div
          className="md:col-span-2 glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h3 className="text-sm font-semibold tracking-wider uppercase text-cyan mb-2">Created</h3>
          <p className="text-gray-400">{booking.createdAt}</p>
        </motion.div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, MapPin, DollarSign, Clock } from 'lucide-react';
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

const formatPrice = (p) => `₱${p.toLocaleString()}`;

export default function RentalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const rental = mockRentals.find((r) => r.id === Number(id));
  const [status, setStatus] = useState(rental?.status || 'available');

  if (!rental) {
    return (
      <div className="p-8 text-center">
        <Package size={48} className="text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Rental item not found</p>
        <button onClick={() => navigate('/admin/rentals')} className="text-cyan mt-4 hover:underline">
          Back to Rentals
        </button>
      </div>
    );
  }

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    rental.status = newStatus;
    toast.success(`Status updated to ${newStatus}`);
  };

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/admin/rentals')}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        Back to Rentals
      </button>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div
          className="relative rounded-2xl overflow-hidden h-[350px]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <img src={rental.image} alt={rental.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <span className="text-xs font-semibold tracking-wider uppercase text-cyan">{rental.category}</span>
          <h1 className="text-3xl font-display font-bold text-brand-white mt-1 mb-3">{rental.name}</h1>
          <p className="text-3xl font-bold text-cyan mb-4">{formatPrice(rental.pricePerDay)}<span className="text-lg text-gray-500 font-normal"> /day</span></p>

          <div className="flex items-center gap-3 mb-8">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusBadge(status)}`}>
              {status}
            </span>
            <select
              value={status}
              onChange={handleStatusChange}
              className="px-4 py-2 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
            >
              <option value="available">available</option>
              <option value="rented">rented</option>
              <option value="maintenance">maintenance</option>
            </select>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <DollarSign size={18} className="text-cyan" />
              <span>₱{rental.pricePerDay.toLocaleString()} per day rental fee</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Package size={18} className="text-cyan" />
              <span>Category: {rental.category}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

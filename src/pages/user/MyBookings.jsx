import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Edit3, XCircle, Package, AlertCircle } from 'lucide-react';
import { useUserAuth } from '../../context/UserAuthContext';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import toast from 'react-hot-toast';

const statusBadge = (status) => {
  const map = {
    pending: 'bg-amber/10 text-amber border-amber/20',
    confirmed: 'bg-cyan/10 text-cyan border-cyan/20',
    cancelled: 'bg-rose/10 text-rose border-rose/20',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', minimumFractionDigits: 0 }).format(amount);

export default function MyBookings() {
  const { currentUser, getUserBookings, updateBooking, cancelBooking } = useUserAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [editingBooking, setEditingBooking] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    if (currentUser) setBookings(getUserBookings());
  }, [currentUser, getUserBookings]);

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setEditForm({
      eventName: booking.eventInfo?.eventName || '',
      eventType: booking.eventInfo?.eventType || '',
      location: booking.eventInfo?.location || '',
      date: booking.eventInfo?.date || '',
      startTime: booking.eventInfo?.startTime || '',
      endTime: booking.eventInfo?.endTime || '',
      expectedGuests: booking.eventInfo?.expectedGuests || '',
      additionalNotes: booking.additionalNotes || '',
    });
  };

  const handleSaveEdit = () => {
    if (!editingBooking) return;
    updateBooking(editingBooking.id, {
      eventInfo: {
        eventName: editForm.eventName,
        eventType: editForm.eventType,
        location: editForm.location,
        date: editForm.date,
        startTime: editForm.startTime,
        endTime: editForm.endTime,
        expectedGuests: editForm.expectedGuests,
      },
      additionalNotes: editForm.additionalNotes,
    });
    setBookings(getUserBookings());
    setEditingBooking(null);
    toast.success('Booking updated successfully!');
  };

  const handleCancel = () => {
    if (!cancelTarget) return;
    cancelBooking(cancelTarget.id);
    setBookings(getUserBookings());
    setCancelTarget(null);
    toast.success('Booking cancelled');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark">
        <p className="text-gray-400">Please log in to view your bookings.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark2 to-brand-dark" />
      <div className="container-premium relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-white">My Bookings</h1>
          <p className="text-gray-400 mt-2">Manage your event bookings</p>
        </motion.div>

        {bookings.length === 0 ? (
          <motion.div
            className="glass rounded-3xl p-16 text-center border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan/10 to-lime/10 flex items-center justify-center mx-auto mb-6 border border-cyan/10">
              <Package size={40} className="text-cyan" />
            </div>
            <h2 className="text-2xl font-display font-bold text-brand-white mb-3">No Bookings Yet</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              You haven't made any bookings yet. Start planning your next event!
            </p>
            <Button size="lg" icon={Calendar} onClick={() => navigate('/booking')}>
              Book Now
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking, index) => {
              const eventInfo = booking.eventInfo || {};
              return (
                <motion.div
                  key={booking.id}
                  className="glass rounded-2xl p-6 md:p-8 border border-white/5 hover:border-cyan/10 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-brand-white truncate">
                          {eventInfo.eventName || 'Untitled Event'}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusBadge(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
                        {eventInfo.eventType && (
                          <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-cyan" />
                            {eventInfo.eventType}
                          </span>
                        )}
                        {eventInfo.date && (
                          <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-cyan" />
                            {eventInfo.date}
                          </span>
                        )}
                        {eventInfo.location && (
                          <span className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-cyan" />
                            {eventInfo.location}
                          </span>
                        )}
                      </div>
                      {booking.estimatedBudget && (
                        <p className="text-sm font-semibold text-cyan mt-2">
                          Budget: {formatCurrency(Number(booking.estimatedBudget))}
                        </p>
                      )}
                      {booking.additionalNotes && (
                        <p className="text-sm text-gray-500 mt-2 line-clamp-1">{booking.additionalNotes}</p>
                      )}
                      {booking.services?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {booking.services.map((s) => (
                            <span key={s} className="px-3 py-1 rounded-full bg-cyan/5 text-cyan text-xs font-medium border border-cyan/10">
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {booking.status !== 'cancelled' && (
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <button
                          onClick={() => handleEdit(booking)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all text-sm font-medium"
                        >
                          <Edit3 size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => setCancelTarget(booking)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-gray-400 hover:text-rose hover:border-rose/30 transition-all text-sm font-medium"
                        >
                          <XCircle size={16} />
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-gray-500">Booked on: {booking.createdAt || booking.submittedAt}</span>
                    <span className="text-xs text-gray-500">Ref: #{booking.id}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Modal isOpen={!!editingBooking} onClose={() => setEditingBooking(null)}>
        {editingBooking && (
          <div className="p-6 max-w-lg w-full">
            <h2 className="text-2xl font-display font-bold text-brand-white mb-6">Edit Booking</h2>
            <div className="space-y-4">
              <Input
                label="Event Name"
                value={editForm.eventName}
                onChange={(e) => setEditForm({ ...editForm, eventName: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Event Type"
                  value={editForm.eventType}
                  onChange={(e) => setEditForm({ ...editForm, eventType: e.target.value })}
                />
                <Input
                  label="Date"
                  type="date"
                  value={editForm.date}
                  onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                />
              </div>
              <Input
                label="Location"
                value={editForm.location}
                onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Start Time"
                  type="time"
                  value={editForm.startTime}
                  onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })}
                />
                <Input
                  label="End Time"
                  type="time"
                  value={editForm.endTime}
                  onChange={(e) => setEditForm({ ...editForm, endTime: e.target.value })}
                />
              </div>
              <Input
                label="Expected Guests"
                value={editForm.expectedGuests}
                onChange={(e) => setEditForm({ ...editForm, expectedGuests: e.target.value })}
              />
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Additional Notes</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2 border border-brand-border text-brand-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan/50 focus:border-cyan/50 transition-all resize-none"
                  rows={3}
                  value={editForm.additionalNotes}
                  onChange={(e) => setEditForm({ ...editForm, additionalNotes: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <Button variant="ghost" className="flex-1!" onClick={() => setEditingBooking(null)}>Cancel</Button>
              <Button className="flex-1!" onClick={handleSaveEdit}>Save Changes</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={!!cancelTarget} onClose={() => setCancelTarget(null)} size="max-w-md">
        {cancelTarget && (
          <div className="text-center -mt-2">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-rose/20 to-rose/5 flex items-center justify-center mx-auto mb-5 border border-rose/20">
              <AlertCircle size={36} className="text-rose" />
            </div>
            <h2 className="text-2xl font-display font-bold text-brand-white mb-2">Cancel Booking?</h2>
            <p className="text-gray-400 mb-1">This action cannot be undone.</p>
            <p className="text-sm text-gray-500 mb-8 p-3 rounded-xl bg-white/5 border border-white/5">
              "{cancelTarget.eventInfo?.eventName || 'Untitled Event'}"
            </p>
            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1!" onClick={() => setCancelTarget(null)}>Keep Booking</Button>
              <Button className="flex-1! bg-rose! hover:bg-rose/80! shadow-lg shadow-rose/20!" onClick={handleCancel}>Yes, Cancel</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

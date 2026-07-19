import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const categories = ['LED Wall', 'Sound', 'Lighting', 'Stage'];
const rentalStatuses = ['available', 'rented', 'maintenance'];

export default function AddRental() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState('available');
  const [image, setImage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setPreview(dataUrl);
      setImage(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !category || !pricePerDay) {
      toast.error('Please fill in all required fields');
      return;
    }
    const item = {
      id: Date.now(),
      name,
      category,
      pricePerDay: Number(pricePerDay),
      quantity: Number(quantity),
      status,
      image: image || 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=200&q=60',
    };
    navigate('/admin/rentals', { state: { newRental: item }, replace: true });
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

      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Package size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Add Rental Item</h1>
            <p className="text-gray-400 text-sm mt-1">Add new equipment to the rental inventory</p>
          </div>
        </div>

        <div className="glass rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Image</label>
              <div className="flex items-start gap-4">
                <label className="relative cursor-pointer group">
                  <div className={`w-32 h-32 rounded-2xl border-2 border-dashed ${preview ? 'border-cyan/40' : 'border-brand-border'} flex items-center justify-center overflow-hidden group-hover:border-cyan/50 transition-colors`}>
                    {preview ? (
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <Upload size={24} className="text-gray-500 mx-auto mb-1" />
                        <span className="text-xs text-gray-500">Upload</span>
                      </div>
                    )}
                  </div>
                  <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                </label>
                {!imageFile && (
                  <p className="text-xs text-gray-500 mt-2">Upload an image or leave empty for a default image</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                placeholder="e.g. LED Panel P2.9"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
              >
                <option value="" disabled>Select category</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Price Per Day (₱) *</label>
              <input
                type="number"
                value={pricePerDay}
                onChange={(e) => setPricePerDay(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                placeholder="e.g. 15000"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                  placeholder="e.g. 1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
                >
                  {rentalStatuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/admin/rentals')}
                className="px-6 py-3 rounded-xl border border-brand-border text-gray-400 hover:text-brand-white hover:bg-brand-dark2/50 transition-all text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Add Item
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

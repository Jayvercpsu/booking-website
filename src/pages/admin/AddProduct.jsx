import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

const productTypes = ['individual', 'package'];
const productCategories = ['Audio Equipment', 'Lighting Gear', 'Accessories', 'Event Packages'];

const autoStatus = (qty) => {
  if (qty <= 0) return 'out-of-stock';
  if (qty <= 10) return 'low-stock';
  return 'in-stock';
};

const statusBadge = {
  'in-stock': 'bg-emerald-500/10 text-emerald-400',
  'low-stock': 'bg-amber-500/10 text-amber',
  'out-of-stock': 'bg-rose-500/10 text-rose',
};

export default function AddProduct() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [type, setType] = useState('individual');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [preview, setPreview] = useState('');

  const parsedStock = Number(stock) || 0;
  const previewStatus = autoStatus(parsedStock);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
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
    if (!name || !category || !price) {
      toast.error('Please fill in all required fields');
      return;
    }
    const item = {
      id: Date.now(),
      name,
      type,
      category,
      price: Number(price),
      stock: parsedStock,
      status: previewStatus,
      image: image || 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&q=60',
    };
    navigate('/admin/sales', { state: { newProduct: item }, replace: true });
  };

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/admin/sales')}
        className="flex items-center gap-2 text-gray-400 hover:text-cyan transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        Back to Sales
      </button>

      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <ShoppingBag size={28} className="text-cyan" />
          <div>
            <h1 className="text-3xl font-display font-bold text-brand-white">Add Product</h1>
            <p className="text-gray-400 text-sm mt-1">Add a new product or package for sale</p>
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
                {!preview && (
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
                placeholder="e.g. Wireless Handheld Microphone"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Type *</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
                >
                  {productTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 cursor-pointer"
                >
                  <option value="" disabled>Select category</option>
                  {productCategories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Price (₱) *</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                  placeholder="e.g. 8500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Stock</label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-sm focus:outline-none focus:border-cyan/50 transition-colors"
                  placeholder="e.g. 10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Status <span className="text-gray-500 font-normal">(auto-calculated)</span></label>
              <div className="flex items-center gap-3 mt-1">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusBadge[previewStatus]}`}>
                  {previewStatus.replace('-', ' ')}
                </span>
                <span className="text-xs text-gray-500">
                  {parsedStock === 0 ? 'No stock' : parsedStock <= 10 ? 'Low stock' : 'Sufficient stock'}
                </span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/admin/sales')}
                className="px-6 py-3 rounded-xl border border-brand-border text-gray-400 hover:text-brand-white hover:bg-brand-dark2/50 transition-all text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan to-lime text-brand-dark font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Add Product
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

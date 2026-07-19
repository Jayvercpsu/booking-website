import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Box, Minus, Plus } from 'lucide-react';
import { mockSales } from '../../utils/mockData';
import toast from 'react-hot-toast';

const stockBadge = (status) => {
  const map = {
    'in-stock': 'bg-emerald-500/10 text-emerald-400',
    'low-stock': 'bg-amber-500/10 text-amber',
    'out-of-stock': 'bg-rose-500/10 text-rose',
  };
  return map[status] || 'bg-gray-500/10 text-gray-400';
};

const autoStatus = (qty) => {
  if (qty <= 0) return 'out-of-stock';
  if (qty <= 10) return 'low-stock';
  return 'in-stock';
};

const formatPrice = (p) => `₱${p.toLocaleString()}`;

export default function SaleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockSales.find((p) => p.id === Number(id));
  const [stock, setStock] = useState(product?.stock ?? 0);
  const [status, setStatus] = useState(product?.status || autoStatus(product?.stock ?? 0));

  if (!product) {
    return (
      <div className="p-8 text-center">
        <ShoppingBag size={48} className="text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Product not found</p>
        <button onClick={() => navigate('/admin/sales')} className="text-cyan mt-4 hover:underline">
          Back to Sales
        </button>
      </div>
    );
  }

  const updateStock = (newQty) => {
    const qty = Math.max(0, newQty);
    setStock(qty);
    product.stock = qty;
    const newStatus = autoStatus(qty);
    setStatus(newStatus);
    product.status = newStatus;
    toast.success(`Stock updated to ${qty} — ${newStatus.replace('-', ' ')}`);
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

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div
          className="relative rounded-2xl overflow-hidden h-[350px]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              product.type === 'package' ? 'bg-amber/20 text-amber' : 'bg-cyan/20 text-cyan'
            }`}>
              {product.type}
            </span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <span className="text-xs font-semibold tracking-wider uppercase text-cyan">{product.category}</span>
          <h1 className="text-3xl font-display font-bold text-brand-white mt-1 mb-3">{product.name}</h1>
          <p className="text-3xl font-bold text-cyan mb-6">{formatPrice(product.price)}</p>

          <div className="glass rounded-2xl p-6 mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-3">Stock Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => updateStock(stock - 1)}
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-rose hover:border-rose/30 transition-all"
                aria-label="Decrease stock"
              >
                <Minus size={18} />
              </button>
              <input
                type="number"
                value={stock}
                onChange={(e) => updateStock(Number(e.target.value))}
                className="w-24 text-center px-4 py-2.5 rounded-xl bg-brand-dark2/50 border border-brand-border text-brand-white text-lg font-bold focus:outline-none focus:border-cyan/50 transition-colors"
              />
              <button
                onClick={() => updateStock(stock + 1)}
                className="p-2.5 rounded-xl glass text-gray-400 hover:text-cyan hover:border-cyan/30 transition-all"
                aria-label="Increase stock"
              >
                <Plus size={18} />
              </button>
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${stockBadge(status)}`}>
                {status === 'in-stock' ? 'In Stock' : status === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <ShoppingBag size={18} className="text-cyan" />
              <span>Type: {product.type}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Box size={18} className="text-cyan" />
              <span>Category: {product.category}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

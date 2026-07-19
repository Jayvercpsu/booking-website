import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Check, Box, Star, Package } from 'lucide-react';
import { SALES_PRODUCTS } from '../../utils/constants';
import Button from '../../components/Button';

export default function SaleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = SALES_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="p-8 text-center">
        <Package size={48} className="text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Product not found</p>
        <button onClick={() => navigate('/admin/sales')} className="text-cyan mt-4 hover:underline">
          Back to Sales
        </button>
      </div>
    );
  }

  const formatPrice = (p) => `₱${p.toLocaleString()}`;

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
          <p className="text-3xl font-bold text-cyan mb-4">{formatPrice(product.price)}</p>
          <div className="flex items-center gap-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              product.status === 'in-stock' ? 'bg-emerald-500/10 text-emerald-400' : product.status === 'low-stock' ? 'bg-amber-500/10 text-amber' : 'bg-rose-500/10 text-rose'
            }`}>
              {product.status === 'in-stock' ? 'In Stock' : product.status === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
            </span>
            {product.stock && <span className="text-sm text-gray-500">{product.stock} units</span>}
          </div>
          <p className="text-gray-300 leading-relaxed mb-6">{product.description}</p>

          {product.specs && (
            <>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white mb-3 flex items-center gap-2">
                <Star size={16} className="text-cyan" /> Specifications
              </h3>
              <div className="space-y-1.5 mb-6">
                {product.specs.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                    <Check size={14} className="text-cyan flex-shrink-0" /> {s}
                  </div>
                ))}
              </div>
            </>
          )}

          {product.includes && (
            <>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white mb-3 flex items-center gap-2">
                <Box size={16} className="text-amber" /> Includes
              </h3>
              <div className="space-y-1.5 mb-6">
                {product.includes.map((inc, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                    <Check size={14} className="text-amber flex-shrink-0" /> {inc}
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

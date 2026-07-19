import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Check, Package, Box, Star } from 'lucide-react';
import { SALES_PRODUCTS } from '../utils/constants';
import Button from '../components/Button';

export default function SaleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = SALES_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center gap-4">
        <Package size={64} className="text-gray-600" />
        <p className="text-gray-400 text-lg">Product not found</p>
        <Button variant="secondary" onClick={() => navigate('/sales')}>Back to Shop</Button>
      </div>
    );
  }

  const formatPrice = (p) => `₱${p.toLocaleString()}`;

  return (
    <div className="pt-32">
      <section className="section-padding">
        <div className="container-premium">
          <button
            onClick={() => navigate('/sales')}
            className="flex items-center gap-2 text-gray-400 hover:text-cyan transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Shop
          </button>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px]"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
                  product.type === 'package'
                    ? 'bg-amber/20 text-amber'
                    : 'bg-cyan/20 text-cyan'
                }`}>
                  {product.type === 'package' ? 'Package' : 'Individual Item'}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-cyan mb-2 block">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-brand-white mb-4">
                {product.name}
              </h1>
              <p className="text-4xl font-bold text-cyan mb-6">{formatPrice(product.price)}</p>

              <div className="flex items-center gap-3 mb-6">
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                  product.status === 'in-stock'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : product.status === 'low-stock'
                    ? 'bg-amber-500/10 text-amber'
                    : 'bg-rose-500/10 text-rose'
                }`}>
                  {product.status === 'in-stock' ? '✓ In Stock' : product.status === 'low-stock' ? '⚠ Low Stock' : '✕ Out of Stock'}
                </span>
                {product.stock && (
                  <span className="text-sm text-gray-500">{product.stock} units available</span>
                )}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8">{product.description}</p>

              {product.type === 'individual' && product.specs && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white mb-4 flex items-center gap-2">
                    <Star size={16} className="text-cyan" /> Specifications
                  </h3>
                  <div className="space-y-2">
                    {product.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <Check size={14} className="text-cyan flex-shrink-0" />
                        <span className="text-gray-400">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.type === 'package' && product.includes && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-white mb-4 flex items-center gap-2">
                    <Box size={16} className="text-amber" /> What's Included
                  </h3>
                  <div className="space-y-2">
                    {product.includes.map((inc, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <Check size={14} className="text-amber flex-shrink-0" />
                        <span className="text-gray-400">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" icon={ShoppingBag} className="!rounded-2xl">
                  Add to Inquiry
                </Button>
                <Button size="lg" variant="secondary" onClick={() => navigate('/contact')}>
                  Contact Us
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

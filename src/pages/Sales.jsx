import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Package, Box, Eye, Search } from 'lucide-react';
import { SALES_PRODUCTS } from '../utils/constants';
import { fadeIn, staggerContainer } from '../utils/animations';
import { heroCarouselImages } from '../utils/localImages';

const typeFilters = ['All', 'Individual', 'Package'];
const categoryFilters = ['All', ...new Set(SALES_PRODUCTS.map((p) => p.category))];

const formatPrice = (p) => `₱${p.toLocaleString()}`;

export default function Sales() {
  const navigate = useNavigate();
  const [typeFilter, setTypeFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = SALES_PRODUCTS.filter((p) => {
    if (typeFilter !== 'All' && p.type !== typeFilter.toLowerCase()) return false;
    if (catFilter !== 'All' && p.category !== catFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="pt-32">
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCarouselImages[1]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
          <motion.p
            className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Shop Products
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Professional <span className="text-gradient-warm">AV Gear</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Professional AV gear and curated packages for purchase. Individual items and complete bundles.
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-12">
        <div className="container-premium">
          <div className="relative mb-6">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-brand-dark2/60 border border-brand-border rounded-xl pl-11 pr-4 py-3 text-sm text-brand-white placeholder-gray-500 focus:outline-none focus:border-cyan/40 transition-colors"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex gap-2">
              {typeFilters.map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    typeFilter === t
                      ? 'bg-cyan text-brand-dark'
                      : 'glass text-gray-400 hover:text-brand-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="w-px h-6 bg-brand-border" />
            <div className="flex flex-wrap gap-2">
              {categoryFilters.map((c) => (
                <button
                  key={c}
                  onClick={() => setCatFilter(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                    catFilter === c
                      ? 'bg-white/10 text-brand-white'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer(0.08)}
            initial="initial"
            animate="animate"
            key={`${typeFilter}-${catFilter}`}
          >
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                className="group glass rounded-2xl overflow-hidden hover:border-cyan/20 transition-all duration-500 cursor-pointer"
                variants={fadeIn('up', index * 0.05)}
                onClick={() => navigate(`/sales/${product.id}`)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      product.type === 'package'
                        ? 'bg-amber/20 text-amber'
                        : 'bg-cyan/20 text-cyan'
                    }`}>
                      {product.type === 'package' ? 'Package' : 'Individual'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-gray-300 backdrop-blur-sm">
                      {product.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-sm ${
                      product.status === 'in-stock'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : product.status === 'low-stock'
                        ? 'bg-amber-500/20 text-amber'
                        : 'bg-rose-500/20 text-rose'
                    }`}>
                      {product.status === 'in-stock' ? 'In Stock' : product.status === 'low-stock' ? 'Low Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-display font-bold text-brand-white mb-1">{product.name}</h3>
                  <p className="text-2xl font-bold text-cyan mb-3">{formatPrice(product.price)}</p>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  {product.type === 'package' && product.includes && (
                    <div className="space-y-1 mb-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Includes:</p>
                      {product.includes.slice(0, 3).map((inc, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                          <div className="w-1 h-1 rounded-full bg-amber/60" />
                          {inc}
                        </div>
                      ))}
                      {product.includes.length > 3 && (
                        <p className="text-xs text-amber/60">+{product.includes.length - 3} more</p>
                      )}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-cyan text-sm font-semibold group/link">
                    <Eye size={16} />
                    <span>View Details</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <ShoppingBag size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 mb-1">No products match your search or filters.</p>
              <button
                onClick={() => { setTypeFilter('All'); setCatFilter('All'); setSearchQuery(''); }}
                className="text-cyan text-sm hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Monitor, Volume2, Lightbulb, Layers, Search } from 'lucide-react';
import { RENTAL_ITEMS } from '../utils/constants';
import { fadeIn, staggerContainer } from '../utils/animations';
import SectionTitle from '../components/SectionTitle';
import { heroCarouselImages } from '../utils/localImages';

const categoryIcons = {
  'LED Wall': Monitor,
  'Sound': Volume2,
  'Lighting': Lightbulb,
  'Stage': Layers,
};

const categories = ['All', ...new Set(RENTAL_ITEMS.map((item) => item.category))];

export default function Rentals() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = RENTAL_ITEMS.filter((item) => {
    if (activeFilter !== 'All' && item.category !== activeFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="pt-32">
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroCarouselImages[0]} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        <div className="absolute bottom-12 left-0 right-0 text-center px-6 z-10">
          <motion.p
            className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Premium Equipment
          </motion.p>
          <motion.h1
            className="text-4xl md:text-6xl font-display font-bold text-brand-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Equipment <span className="text-gradient">Rentals</span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Premium AV equipment available for your next event. High-quality gear, competitive rates.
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
              placeholder="Search equipment..."
              className="w-full bg-brand-dark2/60 border border-brand-border rounded-xl pl-11 pr-4 py-3 text-sm text-brand-white placeholder-gray-500 focus:outline-none focus:border-cyan/40 transition-colors"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? 'bg-cyan text-brand-dark'
                    : 'glass text-gray-400 hover:text-brand-white hover:border-cyan/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            variants={staggerContainer(0.08)}
            initial="initial"
            animate="animate"
            key={activeFilter}
          >
            {filtered.map((item, index) => {
              const Icon = categoryIcons[item.category] || Package;
              return (
                <motion.div
                  key={item.id}
                  className="group glass rounded-2xl overflow-hidden hover:border-cyan/20 transition-all duration-500"
                  variants={fadeIn('up', index * 0.05)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan/20 text-cyan backdrop-blur-sm">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-brand-dark/80 backdrop-blur-sm text-cyan">
                        ₱{item.pricePerDay.toLocaleString()}/day
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-display font-bold text-brand-white mb-2">{item.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="space-y-1.5">
                      {item.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                          <div className="w-1 h-1 rounded-full bg-cyan/60" />
                          {f}
                        </div>
                      ))}
                      {item.features.length > 3 && (
                        <p className="text-xs text-cyan/60">+{item.features.length - 3} more</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <Package size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 mb-1">No items match your search or filter.</p>
              <button
                onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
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

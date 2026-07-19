import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function BookingCard({ service, index, onSelect }) {
  const IconComponent = Icons[service.icon];

  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl border border-brand-border bg-brand-card/50 backdrop-blur-sm cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      onClick={() => onSelect(service)}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-brand-card/20 to-transparent" />
      </div>
      <div className="p-6 relative">
        <div className="absolute -top-10 right-6 w-16 h-16 rounded-2xl glass flex items-center justify-center">
          {IconComponent && <IconComponent size={28} className="text-cyan" />}
        </div>
        <h3 className="text-xl font-bold text-brand-white mb-2 mt-2">{service.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
          {service.description}
        </p>
        <div className="flex items-center gap-2 text-cyan text-sm font-semibold group/link">
          <span>Learn More</span>
          <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
        </div>
      </div>
    </motion.div>
  );
}

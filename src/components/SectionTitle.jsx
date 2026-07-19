import { motion } from 'framer-motion';
import { fadeIn } from '../utils/animations';

export default function SectionTitle({ subtitle, title, description, light = false, align = 'center' }) {
  const alignClasses = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
  };

  return (
    <motion.div
      className={`mb-16 max-w-3xl mx-auto ${alignClasses[align]}`}
      variants={fadeIn('up')}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
    >
      {subtitle && (
          <span className="inline-block text-cyan text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          {subtitle}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-brand-white">
        {title}
      </h2>
      {description && (
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
      <div className="w-20 h-1 bg-gradient-to-r from-cyan to-transparent mx-auto mt-6" />
    </motion.div>
  );
}

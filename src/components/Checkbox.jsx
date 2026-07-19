import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function Checkbox({ label, checked, onChange, icon: Icon, ...props }) {
  return (
    <motion.button
      type="button"
      onClick={() => onChange(!checked)}
      className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 cursor-pointer w-full text-left ${
        checked
          ? 'border-cyan/40 bg-cyan/5 shadow-lg shadow-cyan/10'
          : 'border-brand-border bg-brand-dark3/50 hover:border-white/20'
      }`}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      {...props}
    >
      <div
        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
          checked
          ? 'bg-cyan border-cyan'
          : 'border-gray-500 group-hover:border-cyan/40'
        }`}
      >
        {checked && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Check size={14} className="text-brand-dark font-bold" />
          </motion.div>
        )}
      </div>
      {Icon && <Icon size={20} className={`${checked ? 'text-cyan' : 'text-gray-500'}`} />}
      <span className={`font-medium ${checked ? 'text-brand-white' : 'text-gray-400'}`}>
        {label}
      </span>
    </motion.button>
  );
}

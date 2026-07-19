import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Select({
  label,
  icon: Icon,
  options = [],
  error,
  className = '',
  id,
  register,
  placeholder = 'Select an option',
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className={`relative group ${error ? 'mb-2' : ''}`}>
        {Icon && (
          <Icon
            size={18}
            className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 transition-colors duration-300 ${
              focused ? 'text-cyan' : 'text-gray-500'
            }`}
          />
        )}
        <select
          id={inputId}
          {...(register ? register(id || label) : {})}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`w-full bg-brand-dark3 border rounded-xl px-4 py-4 text-brand-white transition-all duration-300 focus:outline-none appearance-none cursor-pointer ${
            Icon ? 'pl-12' : ''
          } ${
            error
              ? 'border-red-500'
              : focused
              ? 'border-cyan/40 shadow-lg shadow-cyan/5'
              : 'border-brand-border hover:border-white/20'
          } ${className}`}
          {...(register ? {} : props)}
        >
          <option value="" disabled className="bg-brand-dark3">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-brand-dark3">
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          size={18}
          className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
              focused ? 'text-cyan' : 'text-gray-500'
          }`}
        />
        <label
          htmlFor={inputId}
          className={`absolute left-0 px-1 transition-all duration-300 pointer-events-none ${
            Icon ? 'left-12' : 'left-4'
          } ${
            focused || props.value
              ? '-top-2 left-3 text-xs text-cyan bg-brand-dark3 px-2'
              : 'top-4 text-gray-500'
          }`}
        >
          {label}
        </label>
      </div>
      {error && (
        <motion.p
          className="text-red-400 text-sm mt-1 ml-1"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-gradient-to-r from-cyan to-lime text-brand-dark font-semibold hover:from-cyan-light hover:to-cyan shadow-lg shadow-cyan/20',
  secondary: 'glass cyan-border text-brand-white hover:bg-white/5',
  ghost: 'text-gray-400 hover:text-cyan',
  outline: 'border border-cyan/40 text-cyan hover:bg-cyan/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  href,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan/50 focus:ring-offset-2 focus:ring-offset-brand-dark disabled:opacity-50 disabled:cursor-not-allowed';

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      type={href ? undefined : type}
      href={href}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20} />}
    </Component>
  );
}

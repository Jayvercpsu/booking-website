import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

function AnimatedValue({ value }) {
  const [display, setDisplay] = useState(value);
  const frameRef = useRef(null);

  useEffect(() => {
    const target = parseFloat(String(value).replace(/[^0-9.-]/g, ''));
    if (isNaN(target)) { setDisplay(value); return; }
    const prefix = String(value).startsWith('₱') ? '₱' : '';
    const suffix = String(value).includes('+') ? '+' : '';
    const duration = 1500;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = prefix + current.toLocaleString('en-PH') + suffix;
      setDisplay(formatted);
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [value]);

  return <>{display}</>;
}

export default function AdminStatsCard({ icon: Icon, value, label, trend, trendLabel, color = 'cyan' }) {
  const isPositive = trend >= 0;
  const colorMap = {
    cyan: 'from-cyan to-lime',
    amber: 'from-amber to-amber/60',
    rose: 'from-rose to-rose/60',
    violet: 'from-violet to-violet/60',
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center`}>
          {Icon && <Icon size={22} className="text-brand-dark" />}
        </div>
        <div className="flex items-center gap-1 text-sm">
          {isPositive ? (
            <TrendingUp size={16} className="text-green-400" />
          ) : (
            <TrendingDown size={16} className="text-rose-400" />
          )}
          <span className={isPositive ? 'text-green-400' : 'text-rose-400'}>
            {Math.abs(trend)}%
          </span>
        </div>
      </div>
      <p className="text-3xl font-display font-bold text-brand-white mb-1">
        <AnimatedValue value={value} />
      </p>
      <p className="text-gray-400 text-sm">{label}</p>
      {trendLabel && <p className="text-gray-500 text-xs mt-1">{trendLabel}</p>}
    </motion.div>
  );
}

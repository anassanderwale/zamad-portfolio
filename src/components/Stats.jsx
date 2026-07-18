import { useState } from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/tools';
import { useCountUp } from '../hooks/useCountUp';

export default function Stats() {
  const [active, setActive] = useState(false);

  return (
    <section className="relative px-5 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          onViewportEnter={() => setActive(true)}
          viewport={{ once: true, margin: '-60px' }}
          className="relative overflow-hidden rounded-3xl glass-strong px-6 py-12 shadow-glass sm:px-12"
        >
          {/* accent glows */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-gold/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-blueprint/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 blueprint-grid-fine grid-mask opacity-30" />

          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <StatItem key={s.label} stat={s} active={active} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatItem({ stat, active, index }) {
  const value = useCountUp(stat.value, active);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="text-center lg:border-r lg:border-white/5 lg:last:border-r-0"
    >
      <p className="font-display text-4xl font-extrabold tracking-tight text-gold-gradient sm:text-5xl">
        {value}
        {stat.suffix}
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400 sm:text-sm">
        {stat.label}
      </p>
    </motion.div>
  );
}

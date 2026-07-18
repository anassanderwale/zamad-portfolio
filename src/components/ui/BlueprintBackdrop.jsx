import { motion } from 'framer-motion';

/**
 * Ambient animated blueprint layer: grid + a couple of self-drawing
 * technical lines and dimension marks. Purely decorative.
 */
export default function BlueprintBackdrop({ className = '', dense = false }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div
        className={`absolute inset-0 grid-mask ${dense ? 'blueprint-grid-fine' : 'blueprint-grid'}`}
      />

      {/* Self-drawing technical strokes */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.28]" preserveAspectRatio="none">
        <motion.line
          x1="8%" y1="18%" x2="92%" y2="18%"
          stroke="#5AB8E8" strokeWidth="1" strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
        <motion.line
          x1="14%" y1="10%" x2="14%" y2="86%"
          stroke="#5AB8E8" strokeWidth="1" strokeDasharray="4 10"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.6, ease: 'easeInOut', delay: 0.2 }}
        />
        <motion.circle
          cx="14%" cy="18%" r="4"
          fill="none" stroke="#F59E0B" strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.4 }}
        />
      </svg>

      {/* Floating gold glow blobs */}
      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-gold/10 blur-[100px] animate-drift" />
      <div className="absolute -right-16 bottom-1/4 h-80 w-80 rounded-full bg-blueprint/10 blur-[110px] animate-float" />
    </div>
  );
}

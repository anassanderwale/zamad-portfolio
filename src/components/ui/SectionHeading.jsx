import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, accent, align = 'left', desc }) {
  const isCenter = align === 'center';
  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <motion.span
          className={`eyebrow ${isCenter ? 'justify-center' : ''}`}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-6 bg-gold/70" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {title} {accent && <span className="text-gold-gradient">{accent}</span>}
      </motion.h2>
      {desc && (
        <motion.p
          className="mt-4 text-[0.98rem] leading-relaxed text-slate-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}

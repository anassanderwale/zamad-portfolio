import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Layers, ScanLine, ArrowRight } from 'lucide-react';
import { blueprints } from '../data/blueprints';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function BlueprintShowcase() {
  return (
    <section id="drawings" className="relative section-pad overflow-hidden">
      {/* Deep blueprint atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blueprint-deep/40 via-transparent to-blueprint-deep/30" />
      <div className="pointer-events-none absolute inset-0 blueprint-grid grid-mask opacity-60" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Engineering Drawings"
            title="From blueprint"
            accent="to render"
            desc="Every space begins as a line. Hover a drawing to watch it resolve into the built result — the same journey I run from CAD to a coordinated BIM model."
          />
          <Reveal delay={0.2}>
            <div className="flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-blueprint">
              <ScanLine size={15} className="animate-pulse-glow" />
              Hover to reveal
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blueprints.map((bp, i) => (
            <Reveal key={bp.id} delay={i * 0.08}>
              <BlueprintCard bp={bp} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlueprintCard({ bp }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
      className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-blueprint-line/25 bg-blueprint-deep shadow-blueprint outline-none transition-all duration-500 hover:border-gold/50 focus-visible:border-gold"
    >
      {/* Blueprint layer */}
      <img
        src={bp.blueprint}
        alt={`${bp.title} drawing`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Render layer — wiped in on hover */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ clipPath: hover ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      >
        <img
          src={bp.render}
          alt={`${bp.title} rendered`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
      </motion.div>

      {/* Scanning line at the wipe edge */}
      <motion.div
        className="absolute inset-y-0 w-[2px] bg-gold shadow-[0_0_18px_4px_rgba(245,158,11,0.7)]"
        initial={false}
        animate={{ left: hover ? '100%' : '0%', opacity: hover ? [0, 1, 1, 0] : 0 }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      />

      {/* Type tag */}
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blueprint-deep/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-blueprint backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-ink">
          <Layers size={12} />
          {bp.type}
        </span>
      </div>

      {/* Sheet number */}
      <span className="absolute right-4 top-4 z-10 font-mono text-[0.65rem] text-blueprint/70 transition-colors group-hover:text-gold/90">
        {bp.sheet}
      </span>

      {/* Bottom info bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4">
        <div>
          <h3 className="font-display text-base font-semibold text-white drop-shadow">{bp.title}</h3>
          <span className="flex items-center gap-1.5 text-[0.7rem] text-slate-300">
            <Ruler size={11} /> Scale {bp.scale}
          </span>
        </div>
        <motion.span
          className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink"
          animate={{ rotate: hover ? 0 : -45, scale: hover ? 1 : 0.85 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <ArrowRight size={16} />
        </motion.span>
      </div>
    </div>
  );
}

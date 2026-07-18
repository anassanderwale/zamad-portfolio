import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Eye } from 'lucide-react';
import { projects, categories } from '../data/projects';
import SectionHeading from './ui/SectionHeading';

const spanClasses = {
  lg: 'sm:col-span-2 sm:row-span-2',
  md: 'sm:row-span-2',
  sm: '',
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.tags.includes(filter) || p.category === filter);

  return (
    <section id="projects" className="relative section-pad">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Work"
            title="Selected"
            accent="Projects"
            desc="A curated set of architectural and interior visualizations — modeled, lit and rendered from real drawings."
          />

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  filter === c ? 'text-ink' : 'text-slate-300 hover:text-white'
                }`}
              >
                {filter === c && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <motion.div
          layout
          className="mt-12 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.button
                layout
                key={p.id}
                onClick={() => setActive(p)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-2xl text-left ${spanClasses[p.span]}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                {/* Glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <span className="mb-2 w-fit translate-y-2 rounded-full bg-gold/90 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.category}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">{p.title}</h3>
                  <span className="mt-1 flex items-center gap-1.5 text-xs text-gold opacity-0 transition-opacity delay-100 duration-500 group-hover:opacity-100">
                    <Eye size={13} /> View details
                  </span>
                </div>
                {/* corner arrow */}
                <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full glass text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight size={15} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl glass-strong"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full glass text-white hover:text-gold"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <img src={active.img} alt={active.title} className="max-h-[65vh] w-full object-cover" />
              <div className="p-6 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {active.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                  {active.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">{active.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

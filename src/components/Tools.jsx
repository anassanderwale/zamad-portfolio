import { motion } from 'framer-motion';
import { tools } from '../data/tools';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Tools() {
  return (
    <section id="tools" className="relative section-pad">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-fine grid-mask opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Toolkit"
          title="Software &"
          accent="Technologies"
          align="center"
          desc="The BIM, drafting, structural and visualization stack I use to take a project from concept to construction."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {tools.map((tool, i) => (
            <Reveal key={tool.name} delay={(i % 5) * 0.06}>
              <ToolCard tool={tool} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolCard({ tool }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative overflow-hidden rounded-2xl glass p-5 transition-colors hover:border-white/20"
    >
      {/* brand glow on hover */}
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: tool.color }}
      />

      <div
        className="grid h-11 w-11 place-items-center rounded-xl font-display text-lg font-bold"
        style={{ background: `${tool.color}22`, color: tool.color }}
      >
        {tool.name[0]}
      </div>

      <h3 className="mt-4 font-display text-sm font-semibold text-white">{tool.name}</h3>
      <p className="text-[0.7rem] text-slate-400">{tool.role}</p>

      {/* proficiency bar */}
      <div className="mt-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${tool.color}, #F59E0B)` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${tool.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span className="mt-1.5 block text-right text-[0.65rem] font-medium text-slate-500">
          {tool.level}%
        </span>
      </div>
    </motion.div>
  );
}

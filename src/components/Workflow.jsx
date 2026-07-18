import { motion } from 'framer-motion';
import { Lightbulb, PenTool, Box, Camera, Building2 } from 'lucide-react';
import { workflow } from '../data/tools';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const icons = [Lightbulb, PenTool, Box, Camera, Building2];

export default function Workflow() {
  return (
    <section id="workflow" className="relative section-pad">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How I Work"
          title="From concept"
          accent="to construction"
          desc="A repeatable pipeline that keeps design intent, coordination and buildability aligned at every stage."
        />

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <motion.div
            className="absolute left-0 right-0 top-[2.75rem] hidden h-px origin-left bg-gradient-to-r from-gold/60 via-gold/40 to-transparent lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((w, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={w.step} delay={i * 0.12}>
                  <div className="group relative">
                    <div className="relative z-10 mb-5 flex items-center gap-4 lg:block">
                      <span className="grid h-[5.5rem] w-[5.5rem] shrink-0 place-items-center rounded-2xl glass-strong shadow-glass transition-colors duration-300 group-hover:border-gold/40">
                        <Icon size={26} className="text-gold" />
                      </span>
                      <span className="font-display text-4xl font-extrabold text-white/10 lg:absolute lg:right-2 lg:top-1">
                        {w.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{w.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

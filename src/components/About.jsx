import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  BadgeCheck,
  Download,
  Briefcase,
  Languages,
} from 'lucide-react';
import { profile, experience, education, certifications, highlights, languages } from '../data/site';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import GoldButton from './ui/GoldButton';

export default function About() {
  return (
    <section id="about" className="relative section-pad">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-fine grid-mask opacity-40" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="Turning drawings"
          accent="into buildable reality"
          desc={profile.summary}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: profile card + quick facts */}
          <Reveal className="space-y-6">
            <div className="glass-strong overflow-hidden rounded-3xl">
              <div className="relative">
                <img
                  src="/assets/renders/dining.jpg"
                  alt="Interior visualization by Zamad"
                  className="h-56 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-gold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available for work
                </span>
              </div>

              <div className="grid grid-cols-2 divide-x divide-white/5 border-t border-white/5">
                <Fact icon={GraduationCap} label={education.degree} sub={`${education.school.split(',')[0]} · ${education.year}`} />
                <Fact icon={MapPin} label="Based in" sub="Pune, India" />
                <Fact icon={Briefcase} label="Experience" sub="1+ yr · BIM" border />
                <Fact icon={Languages} label="Languages" sub={languages.join(' · ')} border />
              </div>
            </div>

            {/* Certifications */}
            <div className="glass rounded-2xl p-6">
              <p className="eyebrow mb-4">Certified in</p>
              <ul className="space-y-3">
                {certifications.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-300">
                    <BadgeCheck size={18} className="mt-0.5 shrink-0 text-gold" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <GoldButton href={profile.resume} target="_blank" download icon={Download} className="w-full">
              Download Résumé (PDF)
            </GoldButton>
          </Reveal>

          {/* Right: experience timeline */}
          <div>
            <p className="eyebrow mb-6">Professional Journey</p>
            <div className="relative space-y-8 border-l border-white/10 pl-8">
              {/* animated vertical progress */}
              <motion.span
                className="absolute left-0 top-1 w-px bg-gradient-to-b from-gold via-gold/60 to-transparent"
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
              {experience.map((exp, i) => (
                <Reveal key={exp.title} delay={i * 0.1}>
                  <div className="relative">
                    <span className="absolute -left-[2.4rem] top-1 grid h-6 w-6 place-items-center rounded-full border border-gold/40 bg-ink-800">
                      <span className="h-2 w-2 rounded-full bg-gold" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                      {exp.period}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {exp.title}
                    </h3>
                    <p className="text-sm text-slate-400">{exp.org}</p>
                    <ul className="mt-3 space-y-2">
                      {exp.points.map((p, j) => (
                        <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Key highlights chips */}
            <Reveal className="mt-8" delay={0.2}>
              <p className="eyebrow mb-4">Core Strengths</p>
              <div className="flex flex-wrap gap-2.5">
                {highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-gold/40 hover:text-gold"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ icon: Icon, label, sub, border }) {
  return (
    <div className={`flex items-start gap-3 p-5 ${border ? 'border-t border-white/5' : ''}`}>
      <Icon size={20} className="mt-0.5 shrink-0 text-gold" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-white">{label}</p>
        <p className="truncate text-xs text-slate-400">{sub}</p>
      </div>
    </div>
  );
}

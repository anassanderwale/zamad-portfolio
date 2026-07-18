import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Mail, Linkedin, Instagram } from 'lucide-react';
import { useMousePosition } from '../hooks/useMousePosition';
import { profile } from '../data/site';
import { heroTools } from '../data/tools';
import GoldButton from './ui/GoldButton';
import BlueprintBackdrop from './ui/BlueprintBackdrop';

const words = ['DESIGNING', 'MODERN', 'SPACES'];

const toolMeta = {
  AutoCAD: { note: '2D Drafting', color: '#E23A2E' },
  Revit: { note: 'BIM Authoring', color: '#3E7EE5' },
  Navisworks: { note: 'Clash Detection', color: '#F2B03D' },
  SketchUp: { note: '3D Concept', color: '#E86A34' },
  Lumion: { note: 'Rendering', color: '#2FB3C4' },
};

export default function Hero() {
  const ref = useRef(null);
  const mouse = useMousePosition();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Background render + parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img
          src="/assets/renders/balcony-lounge.jpg"
          alt="Evening interior render — glazed lounge seen from the balcony"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      <BlueprintBackdrop />

      {/* Left social rail */}
      <div className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:left-8">
        {[
          { Icon: Linkedin, href: profile.socials.linkedin },
          { Icon: Instagram, href: profile.socials.instagram },
          { Icon: Mail, href: profile.socials.email },
        ].map(({ Icon, href }, i) => (
          <motion.a
            key={i}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 + i * 0.1 }}
            className="grid h-10 w-10 place-items-center rounded-xl glass text-slate-300 transition-colors hover:border-gold/50 hover:text-gold"
          >
            <Icon size={17} />
          </motion.a>
        ))}
        <div className="mx-auto mt-1 h-16 w-px bg-gradient-to-b from-gold/60 to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-28 sm:px-10 lg:px-16"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Left copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold"
            >
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-gold" />
              Civil Engineer · Architectural BIM Modeler
            </motion.span>

            <h1 className="mt-6 font-display font-extrabold uppercase leading-[0.92] tracking-tightest text-white">
              {words.map((word, i) => (
                <span key={word} className="block overflow-hidden">
                  <motion.span
                    className={`inline-block text-[3.2rem] sm:text-[4.6rem] lg:text-[6rem] ${
                      i === 1 ? 'text-gold-gradient' : ''
                    }`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.45 + i * 0.13, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-slate-300 sm:text-base"
            >
              {profile.tagline}. I create functional, buildable and beautiful
              spaces — from precise CAD drawings to clash-free BIM models and
              photoreal renders.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <GoldButton href="#projects" icon={ArrowRight}>
                View Portfolio
              </GoldButton>
              <GoldButton href="#contact" variant="ghost" icon={Mail}>
                Contact Me
              </GoldButton>
            </motion.div>
          </div>

          {/* Right: floating tool cards */}
          <div className="relative hidden h-[380px] lg:block">
            {heroTools.map((tool, i) => {
              const positions = [
                'left-2 top-2',
                'right-0 top-24',
                'left-8 bottom-20',
                'right-6 bottom-0',
              ];
              const depth = (i % 2 === 0 ? 1 : -1) * (18 + i * 6);
              return (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transform: `translate(${mouse.x * depth}px, ${mouse.y * depth}px)`,
                  }}
                  className={`absolute ${positions[i]} w-44`}
                >
                  <div className="glass-strong shimmer-border rounded-2xl p-4 shadow-glass animate-float" style={{ animationDelay: `${i * 0.8}s` }}>
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-9 w-9 place-items-center rounded-lg text-sm font-bold"
                        style={{ background: `${toolMeta[tool].color}22`, color: toolMeta[tool].color }}
                      >
                        {tool[0]}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">{tool}</p>
                        <p className="text-[0.68rem] text-slate-400">{toolMeta[tool].note}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[0.68rem] text-gold">
                      <span className="h-1 w-1 rounded-full bg-gold" /> Proficient
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[0.62rem] uppercase tracking-[0.25em]">Scroll</span>
        <span className="grid h-9 w-6 place-items-start justify-center rounded-full border border-slate-500/60 pt-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-gold"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}

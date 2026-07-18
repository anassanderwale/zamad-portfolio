import { ArrowUp, Linkedin, Instagram, MessageCircle, Mail } from 'lucide-react';
import { profile } from '../data/site';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Drawings', href: '#drawings' },
  { label: 'Tools', href: '#tools' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const socials = [
    { Icon: Linkedin, href: profile.socials.linkedin },
    { Icon: Instagram, href: profile.socials.instagram },
    { Icon: MessageCircle, href: profile.socials.whatsapp },
    { Icon: Mail, href: profile.socials.email },
  ];

  return (
    <footer className="relative border-t border-white/5 px-5 py-12 sm:px-8 lg:px-16">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-fine grid-mask opacity-20" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold/40 bg-ink-800">
              <svg viewBox="0 0 32 32" className="h-5 w-5">
                <path d="M6 26V11l10-6 10 6v15" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
                <path d="M6 26h20M11 26v-8h10v8" fill="none" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">{profile.name}</p>
              <p className="text-xs text-slate-400">Civil Engineer · Architectural BIM Modeler</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-400 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-2.5">
            {socials.map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl glass text-slate-300 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            ©  Designed & Developed by <span className="text-gold font-medium">Anas Sanderwale</span>.
          </p>
          <a
            href="#home"
            className="group flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-gold"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full glass transition-colors group-hover:border-gold/50">
              <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

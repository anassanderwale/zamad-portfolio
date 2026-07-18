import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Instagram,
  MessageCircle,
  Check,
} from 'lucide-react';
import { profile } from '../data/site';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSend = () => {
    const subject = encodeURIComponent(`Project enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: profile.email, href: profile.socials.email },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: '#map' },
  ];

  const socials = [
    { Icon: Linkedin, href: profile.socials.linkedin },
    { Icon: Instagram, href: profile.socials.instagram },
    { Icon: MessageCircle, href: profile.socials.whatsapp },
    { Icon: Mail, href: profile.socials.email },
  ];

  return (
    <section id="contact" className="relative section-pad">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-blueprint-deep/25" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build"
          accent="something precise"
          align="center"
          desc="Have a drawing set that needs modeling, a space that needs visualizing, or a role to fill? Send a note — I usually reply within a day."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: info + map */}
          <Reveal className="space-y-4">
            <div className="glass-strong rounded-3xl p-6 sm:p-8">
              <div className="space-y-4">
                {contactItems.map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-gold/40"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
                      <Icon size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.7rem] uppercase tracking-wider text-slate-500">{label}</p>
                      <p className="truncate text-sm font-medium text-white">{value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                {socials.map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-xl glass text-slate-300 transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Map */}
            <div id="map" className="relative overflow-hidden rounded-3xl border border-white/10">
              <iframe
                title="Pune, India map"
                src="https://www.google.com/maps?q=Pune,Maharashtra,India&output=embed"
                className="h-56 w-full grayscale-[0.3] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 bg-blueprint-deep/20 mix-blend-multiply" />
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="glass-strong h-full rounded-3xl p-6 sm:p-8">
              <div className="space-y-5">
                <Field label="Your name">
                  <input
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Jane Doe"
                    className="input"
                  />
                </Field>
                <Field label="Email address">
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="jane@studio.com"
                    className="input"
                  />
                </Field>
                <Field label="Message">
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell me about your project, drawings or role…"
                    className="input resize-none"
                  />
                </Field>

                <motion.button
                  onClick={handleSend}
                  whileTap={{ scale: 0.97 }}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink shadow-gold transition-colors hover:bg-gold-400"
                >
                  {sent ? (
                    <>
                      <Check size={17} /> Opening your mail app…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send size={16} className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          padding: 0.8rem 1rem;
          font-size: 0.9rem;
          color: #fff;
          transition: border-color .25s, box-shadow .25s;
        }
        .input::placeholder { color: #64748b; }
        .input:focus {
          outline: none;
          border-color: rgba(245,158,11,0.6);
          box-shadow: 0 0 0 3px rgba(245,158,11,0.12);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}

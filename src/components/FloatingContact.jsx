import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { MessageCircle, X, Mail, Phone } from 'lucide-react';
import { profile } from '../data/site';

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const actions = [
    { Icon: MessageCircle, label: 'WhatsApp', href: profile.socials.whatsapp, color: '#25D366' },
    { Icon: Mail, label: 'Email', href: profile.socials.email, color: '#F59E0B' },
    { Icon: Phone, label: 'Call', href: `tel:${profile.phone.replace(/\s/g, '')}`, color: '#3E7EE5' },
  ];

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-gold via-gold-400 to-gold-glow"
        style={{ scaleX: scrollYProgress }}
      />

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3"
          >
            <AnimatePresence>
              {open &&
                actions.map((a, i) => (
                  <motion.a
                    key={a.label}
                    href={a.href}
                    target={a.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.8 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-full glass-strong py-2 pl-4 pr-2 text-sm font-medium text-white shadow-glass"
                  >
                    {a.label}
                    <span
                      className="grid h-9 w-9 place-items-center rounded-full"
                      style={{ background: `${a.color}22`, color: a.color }}
                    >
                      <a.Icon size={17} />
                    </span>
                  </motion.a>
                ))}
            </AnimatePresence>

            <motion.button
              onClick={() => setOpen((v) => !v)}
              whileTap={{ scale: 0.9 }}
              className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-gold-lg"
              aria-label="Contact options"
            >
              <motion.span animate={{ rotate: open ? 90 : 0 }}>
                {open ? <X size={22} /> : <MessageCircle size={22} />}
              </motion.span>
              {!open && (
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/40" />
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

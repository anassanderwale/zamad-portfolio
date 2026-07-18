import { useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Magnetic button. `variant` = 'solid' | 'ghost'.
 * Renders as <a> when `href` is set, otherwise <button>.
 */
export default function GoldButton({
  children,
  href,
  onClick,
  variant = 'solid',
  icon: Icon,
  className = '',
  download,
  target,
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0,0)';
  };

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-display transition-colors duration-300 will-change-transform';
  const styles =
    variant === 'solid'
      ? 'bg-gold text-ink shadow-gold hover:bg-gold-400'
      : 'glass text-white hover:border-gold/50 hover:text-gold';

  const inner = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          size={17}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  const Comp = href ? motion.a : motion.button;
  return (
    <Comp
      ref={ref}
      href={href}
      onClick={onClick}
      download={download}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={`${base} ${styles} ${className}`}
    >
      {inner}
    </Comp>
  );
}

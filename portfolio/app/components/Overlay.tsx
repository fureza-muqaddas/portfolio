'use client';
import { useRef } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const SECTIONS = [
  { scrollStart: 0, scrollEnd: 0.25, label: '01 — Introduction', heading: 'Fureza Muqaddas.', sub: 'AI Developer & Data Scientist', align: 'center' },
  { scrollStart: 0.3, scrollEnd: 0.55, label: '02 — Mission', heading: 'I turn data into\nintelligent applications.', sub: 'Machine learning · NLP · Full-stack AI', align: 'left' },
  { scrollStart: 0.62, scrollEnd: 0.88, label: '03 — Impact', heading: 'Bridging machine learning\nand real-world impact.', sub: 'From raw data to production-ready systems', align: 'right' },
];

function ScrollSection({ section, containerRef }: { section: typeof SECTIONS[0], containerRef: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const opacity = useTransform(scrollYProgress, [section.scrollStart, section.scrollStart + 0.08, section.scrollEnd - 0.08, section.scrollEnd], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [section.scrollStart, section.scrollStart + 0.08], [40, 0]);
  const alignStyles: React.CSSProperties = section.align === 'left' ? { left: '7vw', textAlign: 'left' } : section.align === 'right' ? { right: '7vw', left: 'auto', textAlign: 'right' } : { left: '50%', transform: 'translateX(-50%)', textAlign: 'center' };
  return (
    <motion.div style={{ position: 'absolute', bottom: '12vh', opacity, y, maxWidth: '520px', pointerEvents: 'none', ...alignStyles }}>
      <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>{section.label}</p>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2.8rem,6vw,5.5rem)', fontWeight: 800, lineHeight: 1.02, color: 'var(--text-primary)', whiteSpace: 'pre-line', marginBottom: '1.25rem', textShadow: '0 2px 40px rgba(0,0,0,0.6)' }}>{section.heading}</h2>
      <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.85rem', color: 'rgba(240,240,238,0.55)', lineHeight: 1.7 }}>{section.sub}</p>
    </motion.div>
  );
}

export default function Overlay({ containerRef }: { containerRef: React.RefObject<HTMLElement | null> }) {
  return (
    <div style={{ position: 'absolute', inset: 0, height: '500vh', pointerEvents: 'none', zIndex: 10 }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh' }}>
        {SECTIONS.map(s => <ScrollSection key={s.label} section={s} containerRef={containerRef} />)}
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 2.5, duration: 1 }} style={{ position: 'absolute', bottom: '3.5vh', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.65rem', letterSpacing: '0.2em', color: 'rgba(240,240,238,0.3)', textTransform: 'uppercase' }}>scroll</span>
          <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom,rgba(200,245,66,0.6),transparent)', animation: 'scrollPulse 1.8s ease-in-out infinite' }} />
        </motion.div>
      </div>
      <style>{`@keyframes scrollPulse { 0%,100%{opacity:0.3} 50%{opacity:1} }`}</style>
    </div>
  );
}

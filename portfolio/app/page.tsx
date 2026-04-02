'use client';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Overlay from './components/Overlay';
import Projects from './components/Projects';
import Cursor from './components/Cursor';

const ScrollyCanvas = dynamic(() => import('./components/ScrollyCanvas'), { ssr: false });

export default function Home() {
  const canvasContainerRef = useRef<HTMLElement | null>(null);
  return (
    <>
      <Cursor />
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 6vw', background: 'linear-gradient(to bottom,rgba(8,10,12,0.8),transparent)', pointerEvents: 'none' }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>FM.</span>
        <div style={{ display: 'flex', gap: '2rem', fontFamily: "'DM Mono',monospace", fontSize: '0.7rem', color: 'rgba(240,240,238,0.45)', pointerEvents: 'all' }}>
          <a href="#projects" style={{ color: 'inherit', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,240,238,0.45)')}>work</a>
          <a href="https://github.com/fureza-muqaddas" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,240,238,0.45)')}>github</a>
        </div>
      </nav>
      <main>
        <section ref={canvasContainerRef as React.RefObject<HTMLElement>} style={{ position: 'relative' }}>
          <ScrollyCanvas />
          <Overlay containerRef={canvasContainerRef as React.RefObject<HTMLElement | null>} />
        </section>
        <section id="projects"><Projects /></section>
      </main>
    </>
  );
}

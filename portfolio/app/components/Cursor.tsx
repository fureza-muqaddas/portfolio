'use client';
import { useEffect, useRef } from 'react';
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0, raf: number;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = `${mouseX}px`; dotRef.current.style.top = `${mouseY}px`; }
    };
    const animate = () => {
      ringX += (mouseX - ringX) * 0.12; ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) { ringRef.current.style.left = `${ringX}px`; ringRef.current.style.top = `${ringY}px`; }
      raf = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div style={{position:'fixed',pointerEvents:'none',zIndex:9999,mixBlendMode:'difference'}}>
      <div ref={dotRef} style={{position:'fixed',width:'8px',height:'8px',background:'var(--accent)',borderRadius:'50%',transform:'translate(-50%,-50%)',transition:'transform 0.1s'}} />
      <div ref={ringRef} style={{position:'fixed',width:'36px',height:'36px',border:'1px solid rgba(200,245,66,0.5)',borderRadius:'50%',transform:'translate(-50%,-50%)',transition:'width 0.2s,height 0.2s'}} />
    </div>
  );
}

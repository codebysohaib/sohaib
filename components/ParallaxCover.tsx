'use client';

import { useEffect, useRef } from 'react';

export default function ParallaxCover({ children }: { children: React.ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!innerRef.current) return;
        const rect = innerRef.current.parentElement?.getBoundingClientRect();
        if (!rect) return;
        const offset = Math.min(Math.max(-rect.top * 0.06, -24), 24);
        innerRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="article-cover-frame">
      <div ref={innerRef} className="article-cover-parallax">
        {children}
      </div>
    </div>
  );
}

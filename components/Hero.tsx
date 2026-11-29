'use client';

import { useEffect, useRef } from 'react';
import Button from './Button';
import BrowserMockup from './BrowserMockup';
import PhoneMockup from './PhoneMockup';
import CodeCardMockup from './CodeCardMockup';

export default function Hero() {
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      const dx = targetX - curX;
      const dy = targetY - curY;
      curX += dx * 0.1;
      curY += dy * 0.1;

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${curX * 16}px, ${curY * 12}px, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${curX * -24}px, ${curY * -18}px, 0)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${curX * 30}px, ${curY * -14}px, 0)`;
      }

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight) return;
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-orb hero-orb--violet" aria-hidden="true" />
      <div className="hero-orb hero-orb--peach" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-left">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Available for projects</span>
          </div>

          <h1 className="hero-display">
            <span className="hero-line-mask">
              <span className="hero-line hero-line-1">Sohaib</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line-2 hero-text-gradient">Asif.</span>
            </span>
          </h1>

          <p className="hero-subtitle">Web &amp; Android developer</p>
          <p className="hero-lead">
            I build performant, accessible, and visually precise web and mobile experiences. Obsessed with the details that make software feel effortless.
          </p>

          <div className="hero-actions">
            <Button href="#projects" variant="primary">
              View my work
            </Button>
            <Button href="#contact" variant="ghost">
              Get in touch
            </Button>
          </div>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div ref={layer1Ref} className="stage-layer stage-layer--browser">
            <div className="stage-float stage-float--slow">
              <BrowserMockup url="codebysohaib.dev" />
            </div>
          </div>

          <div ref={layer2Ref} className="stage-layer stage-layer--phone">
            <div className="stage-float stage-float--mid">
              <PhoneMockup />
            </div>
          </div>

          <div ref={layer3Ref} className="stage-layer stage-layer--code">
            <div className="stage-float stage-float--fast">
              <CodeCardMockup filename="developer.js" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const PRELOADER_KEY = 'cbs_preloader_v2';

export default function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>('visible');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPhase('done');
      return;
    }

    try {
      if (sessionStorage.getItem(PRELOADER_KEY) === '1') {
        setPhase('done');
        return;
      }
    } catch {
      // ignore storage errors
    }

    const leaveTimer = setTimeout(() => {
      try {
        sessionStorage.setItem(PRELOADER_KEY, '1');
      } catch {
        // ignore storage errors
      }
      setPhase('leaving');
    }, 1100);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1850);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader ${phase === 'leaving' ? 'preloader--leaving' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-inner">
        <div className="preloader-logo-wrap">
          <Image
            src="/logo.png"
            alt=""
            width={76}
            height={76}
            priority
            className="preloader-logo"
          />
        </div>

      </div>
    </div>
  );
}

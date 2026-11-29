'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const articleBody = document.getElementById('article-prose-body');
      if (articleBody && pathname?.startsWith('/blog/')) {
        const rect = articleBody.getBoundingClientRect();
        const total = articleBody.offsetHeight - window.innerHeight * 0.5;
        const scrolled = -rect.top + window.innerHeight * 0.25;
        const ratio = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) : 0;
        setProgress(ratio);
      } else {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
        setProgress(ratio);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        className="scroll-progress-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

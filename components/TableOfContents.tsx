'use client';

import { useEffect, useState } from 'react';

export interface TOCItem {
  id: string;
  title: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -40% 0px', threshold: 0.1 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav className="article-toc-box" aria-label="Table of Contents">
      <div className="toc-box-header">
        <i className="fas fa-list-ul toc-header-icon"></i>
        <span>In This Article</span>
      </div>
      <div className="toc-grid">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`toc-grid-link ${isActive ? 'active' : ''}`}
              onClick={(e) => handleClick(e, item.id)}
            >
              <span className="toc-num">0{index + 1}.</span>
              <span className="toc-title-text">{item.title}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

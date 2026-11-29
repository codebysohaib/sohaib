'use client';

import { useEffect, useState } from 'react';

export interface TOCItem {
  id: string;
  title: string;
  level?: 2 | 3;
}

interface TableOfContentsProps {
  items: TOCItem[];
  mobileCollapsible?: boolean;
}

export default function TableOfContents({
  items,
  mobileCollapsible = false,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
  const [open, setOpen] = useState<boolean>(!mobileCollapsible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-95px 0px -55% 0px', threshold: 0.05 }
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
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <nav
      className={`toc-nav ${mobileCollapsible ? 'toc-nav--mobile' : 'toc-nav--desktop'}`}
      aria-label="Table of contents"
    >
      {mobileCollapsible ? (
        <button
          type="button"
          className="toc-mobile-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <span>On this page</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease',
            }}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      ) : (
        <div className="toc-heading">On this page</div>
      )}

      {open && (
        <ul className="toc-list">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li
                key={item.id}
                className={item.level === 3 ? 'toc-item toc-item--sub' : 'toc-item'}
              >
                <a
                  href={`#${item.id}`}
                  className={`toc-link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => handleClick(e, item.id)}
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}

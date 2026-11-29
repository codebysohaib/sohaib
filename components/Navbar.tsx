'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from './Button';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === '/';
  const isBlog = pathname?.startsWith('/blog');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`}>
      <nav className="site-nav-inner" aria-label="Primary navigation">
        <Link href="/" className="nav-wordmark">
          <span>codeby</span>
          <span className="nav-wordmark-accent">sohaib</span>
        </Link>

        <ul className="nav-center-links">
          <li>
            <Link href={sectionHref('skills')} className="nav-item-link">
              Skills
            </Link>
          </li>
          <li>
            <Link href={sectionHref('projects')} className="nav-item-link">
              Work
            </Link>
          </li>
          <li>
            <Link href={sectionHref('about')} className="nav-item-link">
              About
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className={`nav-item-link ${isBlog ? 'is-active' : ''}`}
            >
              Blog
            </Link>
          </li>
          <li>
            <Link href={sectionHref('contact')} className="nav-item-link">
              Contact
            </Link>
          </li>
        </ul>

        <div className="nav-right-actions">
          <Button
            href={sectionHref('contact')}
            variant="primary"
            className="nav-talk-btn"
          >
            Let’s talk
          </Button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile-drawer">
          <Link href={sectionHref('skills')} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            Skills
          </Link>
          <Link href={sectionHref('projects')} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            Work
          </Link>
          <Link href={sectionHref('about')} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link
            href="/blog"
            className={`nav-mobile-link ${isBlog ? 'is-active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>
          <Link href={sectionHref('contact')} className="nav-mobile-link" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}

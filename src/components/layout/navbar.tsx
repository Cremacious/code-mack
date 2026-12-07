'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Work',         href: '/#work' },
  { label: 'Services',     href: '/#services' },
  { label: 'How it works', href: '/#how' },
  { label: 'Contact',      href: '/#contact' },
];

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  const accent = dark ? 'var(--aqua)' : 'var(--ocean)';
  return (
    <span className={`font-display font-extrabold text-xl sm:text-[23px] tracking-tight ${dark ? 'text-white' : 'text-[color:var(--ink)]'}`}>
      <span style={{ color: accent }}>{'<'}</span>CODE<span style={{ color: accent }}>{'://'}</span>MACK
      <span style={{ color: accent }}>{'/>'}</span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'pt-2' : 'pt-4'}`}>
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div
          className="bg-white rounded-[30px] transition-shadow duration-300"
          style={{
            boxShadow: scrolled
              ? '0 14px 40px -12px rgba(11,46,107,.45)'
              : '0 14px 40px -16px rgba(11,46,107,.35)',
          }}
        >
          <div className="flex items-center justify-between h-[60px] pl-5 sm:pl-6 pr-2.5">
            <Link href="/#top" aria-label="CodeMack home" className="hover:opacity-85 transition-opacity">
              <Logo />
            </Link>

            <nav className="hidden md:flex items-center gap-1.5" aria-label="Main">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="px-4 py-2 rounded-full text-[15px] font-bold text-[color:var(--ink-2)] hover:text-[color:var(--ink)] hover:bg-[color:var(--sky)] transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              <Link href="/#contact" className="btn btn-coral btn-sm hidden sm:inline-flex">
                Get a quote
              </Link>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="md:hidden p-2.5 rounded-full text-[color:var(--ink)] hover:bg-[color:var(--sky)]"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="md:hidden border-t border-[color:var(--sky)] px-3 py-3" aria-label="Mobile">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-[15px] font-bold text-[color:var(--ink)] hover:bg-[color:var(--sky)]"
                >
                  {label}
                </Link>
              ))}
              <Link href="/#contact" onClick={() => setMenuOpen(false)} className="btn btn-coral btn-sm w-full mt-2 sm:hidden">
                Get a quote
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

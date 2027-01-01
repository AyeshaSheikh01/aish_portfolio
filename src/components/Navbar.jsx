import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/site.js';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ activeSection, isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--surface-overlay)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl font-bold tracking-[-0.04em] text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          AS<span className="text-[var(--accent-ink)]">.</span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent-ink)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Utility: Subtle Availability + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <span
            className="hidden lg:inline-flex items-center gap-2 font-mono-label text-[11px] text-[var(--text-secondary)] whitespace-nowrap shrink-0 mr-1"
            title="Current availability"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]"
            />
            {SITE_CONFIG.availability}
          </span>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between bg-[var(--bg-primary)] px-6 py-8 border-t border-[var(--border-subtle)]"
          >
            <ul className="flex flex-col divide-y divide-[var(--border-subtle)]">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`flex items-baseline justify-between py-5 font-display text-2xl font-medium tracking-[-0.02em] transition-colors ${
                        isActive
                          ? 'text-[var(--accent-ink)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono-label text-xs text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono-label text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]"
                />
                {SITE_CONFIG.availability}
              </span>
              <span>{SITE_CONFIG.name}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

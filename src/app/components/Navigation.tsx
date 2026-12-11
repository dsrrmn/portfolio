import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navigateToHash } from '../utils/hashNav';
import { SPRING_CRISP } from './EditorialReveal';

const NAV_LINKS = [
  { id: 'about', href: '#about', label: 'About', index: '01' },
  { id: 'tech', href: '#tech', label: 'Stack', index: '02' },
  { id: 'projects', href: '#projects', label: 'Projects', index: '03' },
  { id: 'contact', href: '#contact', label: 'Contact', index: '04' },
] as const;

const SCROLL_SECTIONS = ['hero', 'about', 'tech', 'services', 'projects', 'contact'] as const;

const SECTION_TO_NAV: Record<string, string> = {
  hero: '',
  about: 'about',
  tech: 'tech',
  services: 'tech',
  projects: 'projects',
  contact: 'contact',
};

export function Navigation() {
  const [activeNav, setActiveNav] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  );
  const shouldReduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasMobileMenuOpen = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveNav('contact');
        return;
      }

      const probe = window.scrollY + 180;
      let current = 'hero';
      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveNav(SECTION_TO_NAV[current] ?? '');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      if (wasMobileMenuOpen.current) {
        wasMobileMenuOpen.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasMobileMenuOpen.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>('a, button');
      firstLink?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        return;
      }

      if (e.key === 'Tab') {
        const headerFocusables = Array.from(
          headerRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          ) ?? [],
        );
        const drawerFocusables = Array.from(
          drawerRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          ) ?? [],
        );
        const focusables = [...headerFocusables, ...drawerFocusables].filter(
          (el) => el.offsetParent !== null,
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey && (active === first || !focusables.includes(active as HTMLElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !focusables.includes(active as HTMLElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      navigateToHash(href);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.header
        ref={headerRef}
        initial={shouldReduceMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={SPRING_CRISP}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] md:w-auto"
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-2 md:gap-2.5 lg:gap-4 rounded-full border border-border bg-background/85 backdrop-blur-md px-2 py-1.5 shadow-sm"
        >
          <a
            href="#hero"
            onClick={(e) => handleHashClick(e, '#hero')}
            className="flex min-h-11 md:min-h-9 items-center gap-2 pl-3 pr-2 py-1.5 whitespace-nowrap shrink-0 font-mono text-xs font-medium uppercase tracking-[0.16em] text-foreground hover:text-primary transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>Desir</span>
          </a>

          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleHashClick(e, link.href)}
                  className="relative px-2.5 lg:px-3.5 py-1.5 rounded-full whitespace-nowrap font-mono text-xs uppercase tracking-[0.12em] transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={SPRING_CRISP}
                      className="absolute inset-0 rounded-full bg-card border border-border"
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-foreground font-medium'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                    )}
                    {link.label}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-11 w-11 md:h-9 md:w-9 items-center justify-center rounded-full border border-input text-muted-foreground hover:text-foreground hover:bg-card transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleHashClick(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 whitespace-nowrap shrink-0 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-input text-foreground hover:bg-card transition-colors cursor-pointer shrink-0"
            >
              {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={SPRING_CRISP}
            className="fixed inset-0 z-40 md:hidden bg-background/95 backdrop-blur-lg px-6 pt-28 pb-8 overflow-y-auto"
          >
            <div
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="flex min-h-full flex-col justify-between"
            >
              <div className="border-t border-border">
                {NAV_LINKS.map((link) => {
                  const isActive = activeNav === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleHashClick(e, link.href)}
                      className="flex items-baseline justify-between border-b border-border py-5 group"
                    >
                      <span className="font-display text-3xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {link.label}
                      </span>
                      <span
                        className={`font-mono text-xs uppercase tracking-[0.14em] ${
                          isActive ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        {link.index} /
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="space-y-4">
                <a
                  href="#contact"
                  onClick={(e) => handleHashClick(e, '#contact')}
                  className="flex w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight size={15} />
                </a>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground pt-2">
                  <span>Legazpi / Remote</span>
                  <a
                    href="mailto:desir.arm4n@proton.me"
                    className="inline-flex min-h-11 items-center hover:text-foreground transition-colors"
                  >
                    desir.arm4n@proton.me
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

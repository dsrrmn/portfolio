import React from 'react';
import { Coffee, Github, Mail } from 'lucide-react';
import { navigateToHash } from '../utils/hashNav';

const FOOTER_LINKS = [
  { href: '#hero', label: 'Top' },
  { href: '#about', label: 'About' },
  { href: '#tech', label: 'Stack' },
  { href: '#services', label: 'Disciplines' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    navigateToHash(href);
  };

  return (
    <footer className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-foreground mb-3">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Desir</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Backend Developer specializing in Python, cloud solutions, and
              computer vision. Available for freelance work.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-0 md:gap-y-2 gap-x-6">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleHashClick(e, link.href)}
                    className="inline-flex min-h-11 min-w-11 md:min-h-8 items-center font-mono text-xs uppercase tracking-[0.1em] text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Connect
            </h4>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/dsrrmn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="flex h-11 w-11 items-center justify-center border border-input bg-background text-foreground hover:border-foreground hover:text-primary transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="mailto:desir.arm4n@proton.me"
                aria-label="Email desir.arm4n@proton.me"
                title="Email"
                className="flex h-11 w-11 items-center justify-center border border-input bg-background text-foreground hover:border-foreground hover:text-primary transition-colors"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://buymeacoffee.com/desir.arm4n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy me a coffee"
                title="Buy me a coffee"
                className="flex h-11 w-11 items-center justify-center border border-input bg-background text-foreground hover:border-foreground hover:text-primary transition-colors"
              >
                <Coffee size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
          <span>Desir © 2026</span>
          <span>ML · COMPUTER VISION · FULL-STACK</span>
        </div>
      </div>
    </footer>
  );
}

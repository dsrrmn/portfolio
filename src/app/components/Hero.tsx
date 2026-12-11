/// <reference path="../../assets.d.ts" />
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Coffee, Github, Mail } from 'lucide-react';
import { navigateToHash } from '../utils/hashNav';
import { MaskedReveal, SPRING_CRISP } from './EditorialReveal';
import heroImage from '../../assets/hero.png';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    navigateToHash(href);
  };

  return (
    <section
      id="hero"
      className="relative editorial-dot-grid border-b border-border pt-24 md:pt-28"
    >
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_CRISP}
              className="inline-flex items-start sm:items-center gap-2.5 border border-border bg-background px-3 py-1.5 mb-8"
            >
              <span className="relative flex h-2 w-2 mt-1 sm:mt-0 shrink-0" aria-hidden="true">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.04em] sm:tracking-[0.12em] text-foreground">
                AVAILABLE FOR FREELANCE — LEGAZPI / REMOTE
              </span>
            </motion.div>

            <MaskedReveal immediate className="mb-6">
              <h1
                className="font-display font-bold leading-[0.98] tracking-[-0.03em] text-foreground"
                style={{ fontSize: 'clamp(2.75rem, 6vw, 5.25rem)' }}
              >
                Hi, I&apos;m Desir.
                <span className="block text-muted-foreground mt-2">
                  ML, Vision &amp; Full-Stack Systems.
                </span>
              </h1>
            </MaskedReveal>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mb-8"
            >
              I design and train intelligent systems with Python, then build the
              full-stack apps that deploy and scale them. Models in production,
              not just in notebooks.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <a
                href="#contact"
                onClick={(e) => handleHashClick(e, '#contact')}
                className="inline-flex min-h-11 items-center justify-center gap-2.5 bg-primary px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <span>Start a conversation</span>
                <ArrowRight size={15} />
              </a>
              <a
                href="#projects"
                onClick={(e) => handleHashClick(e, '#projects')}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-input bg-background px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-foreground hover:bg-card transition-colors"
              >
                <span>Explore selected work</span>
              </a>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3 border-t border-border pt-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mr-2">
                Channels //
              </span>
              <a
                href="https://github.com/dsrrmn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex min-h-11 items-center gap-2 border border-input bg-background px-3.5 py-2.5 text-xs font-mono text-foreground hover:border-foreground transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href="mailto:desir.arm4n@proton.me"
                aria-label="Send email to desir.arm4n@proton.me"
                title="Email"
                className="inline-flex min-h-11 items-center gap-2 border border-input bg-background px-3.5 py-2.5 text-xs font-mono text-foreground hover:border-foreground transition-colors"
              >
                <Mail size={14} />
                <span>ProtonMail</span>
              </a>
              <a
                href="https://buymeacoffee.com/desir.arm4n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buy me a coffee"
                title="Buy me a coffee"
                className="inline-flex min-h-11 items-center gap-2 border border-input bg-background px-3.5 py-2.5 text-xs font-mono text-foreground hover:border-foreground transition-colors"
              >
                <Coffee size={14} />
                <span>Buy me a coffee</span>
              </a>
            </motion.div>
          </div>

          {/* Right Specimen Frame (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative border border-border bg-card">
              {/* Corner Registration Crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2.5 -left-1.5 font-mono text-xs text-muted-foreground"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2.5 -right-1.5 font-mono text-xs text-muted-foreground"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-2.5 -left-1.5 font-mono text-xs text-muted-foreground"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-2.5 -right-1.5 font-mono text-xs text-muted-foreground"
              >
                +
              </span>

              <div className="flex items-center justify-between border-b border-border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                <span>SPECIMEN // 00</span>
                <span>PYTHON · CV · REACT</span>
              </div>

              <div className="p-6 sm:p-8 bg-background/60 flex items-center justify-center">
                <img
                  src={heroImage}
                  alt="Desir"
                  className="w-full max-w-sm mx-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                <span>FIG 01. // ML · COMPUTER VISION · FULL-STACK</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

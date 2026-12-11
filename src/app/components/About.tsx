import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MaskedReveal, VIEWPORT_CONFIG } from './EditorialReveal';

const MILESTONES = [
  {
    index: '01 — CHILDHOOD',
    title: 'Gaming Passion',
    description: 'Discovered my love for technology through gaming experiences',
    active: false,
  },
  {
    index: '02 — 2020',
    title: 'Started Programming',
    description: 'Began my journey into the world of software development',
    active: false,
  },
  {
    index: '03 — 2024',
    title: 'Professional Work',
    description: 'Started taking on commissions and building real-world solutions',
    active: true,
  },
] as const;

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Manifesto Column (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              01 / BACKGROUND
            </p>
            <MaskedReveal className="mb-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                About Me
              </h2>
            </MaskedReveal>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl mb-6">
              A developer focused on building intelligent systems and scalable
              applications — bridging edge hardware, computer vision inference,
              and modern web engineering.
            </p>
            <div className="border-t border-border pt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              FROM HARDWARE SENSORS TO CLOUD INTERFACES
            </div>
          </div>

          {/* Right Vertical Hairline Timeline (8 cols) */}
          <div className="lg:col-span-8">
            <div className="relative border-l border-border pl-6 sm:pl-10">
              {MILESTONES.map((milestone, idx) => (
                <motion.article
                  key={milestone.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative border-b border-border last:border-b-0 py-8 first:pt-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] sm:-left-[45px] ${
                      idx === 0 ? 'top-1.5' : 'top-9.5'
                    } h-2.5 w-2.5 border ${
                      milestone.active
                        ? 'bg-primary border-primary'
                        : 'bg-background border-border'
                    }`}
                  />

                  <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-muted-foreground mb-3 flex items-center gap-3">
                    <span>{milestone.index}</span>
                    {milestone.active && (
                      <span className="text-xs text-primary border border-primary/40 px-2 py-0.5">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
                    {milestone.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

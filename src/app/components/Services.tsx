import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MaskedReveal, VIEWPORT_CONFIG } from './EditorialReveal';

const DISCIPLINES = [
  {
    index: '01',
    title: 'AI Solutions',
    summary: 'End-to-end training, computer vision pipelines, and production inference.',
    items: [
      'Custom model training',
      'Computer vision systems',
      'Automation and analytics',
      'AI integration into existing products',
    ],
  },
  {
    index: '02',
    title: 'Full Stack Development',
    summary: 'Responsive web interfaces, service APIs, and scalable cloud delivery.',
    items: [
      'Web applications',
      'Admin dashboards',
      'REST APIs',
      'Cloud deployment',
    ],
  },
] as const;

export function Services() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="scroll-mt-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              03 / DISCIPLINES
            </p>
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                What I Build
              </h2>
            </MaskedReveal>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Specialized solutions from intelligent systems to full-stack
            applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-border divide-y md:divide-y-0 md:divide-x divide-border">
          {DISCIPLINES.map((discipline, idx) => (
            <motion.article
              key={discipline.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.5,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 sm:p-10 bg-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between border-b border-border pb-6 mb-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground block mb-2">
                      SPEC // {discipline.index}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                      {discipline.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-4xl sm:text-5xl font-medium text-muted-foreground leading-none"
                  >
                    {discipline.index}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground mb-8">
                  {discipline.summary}
                </p>
              </div>

              <ul className="space-y-3 border-t border-border pt-6">
                {discipline.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-primary font-medium mt-0.5 select-none"
                    >
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

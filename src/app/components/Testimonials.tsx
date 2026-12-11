import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { VIEWPORT_CONFIG } from './EditorialReveal';

export const AIRA_TESTIMONIAL = {
  name: 'Aira',
  position: 'Student',
  project: 'Touchless Lock System',
  paragraphs: [
    'Thank you to the three of you for helping us with our device. We really appreciate the time and effort you gave throughout the whole process.',
    'When it came to the device, you were very consistent in giving updates, fixing issues, and making improvements whenever needed.',
  ],
  highlight:
    'When it came to the device, you were very consistent in giving updates, fixing issues, and making improvements whenever needed.',
} as const;

export function TestimonialPullQuote() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.blockquote
      id="testimonials"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 border-t border-border bg-card p-6 sm:p-8"
    >
      <div className="border-l-2 border-primary pl-4 sm:pl-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-medium">
            CLIENT ENDORSEMENT // {AIRA_TESTIMONIAL.project}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            VERIFIED COLLABORATION
          </span>
        </div>

        <div className="space-y-2.5 text-sm leading-relaxed text-muted-foreground max-w-2xl">
          {AIRA_TESTIMONIAL.paragraphs.map((paragraph, idx) => {
            const isHighlight = paragraph === AIRA_TESTIMONIAL.highlight;
            return (
              <p
                key={idx}
                className={
                  isHighlight
                    ? 'text-foreground font-medium not-italic'
                    : 'italic'
                }
              >
                {idx === 0 ? `“${paragraph}` : paragraph}
                {idx === AIRA_TESTIMONIAL.paragraphs.length - 1 ? '”' : ''}
              </p>
            );
          })}
        </div>

        <footer className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.12em]">
          <cite className="not-italic font-medium text-foreground whitespace-nowrap">
            — {AIRA_TESTIMONIAL.name}
          </cite>
          <span className="text-muted-foreground">
            {AIRA_TESTIMONIAL.position} · {AIRA_TESTIMONIAL.project}
          </span>
        </footer>
      </div>
    </motion.blockquote>
  );
}

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MaskedReveal, VIEWPORT_CONFIG } from './EditorialReveal';

const STACK_LAYERS = [
  {
    index: '01',
    title: 'AI, Computer Vision & Data',
    subtitle: 'Training, inference pipelines & telemetry',
    technologies: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'YOLOv8',
      'OpenCV',
      'MediaPipe',
      'Scikit-learn',
      'NumPy',
      'Pandas',
    ],
  },
  {
    index: '02',
    title: 'Systems & Edge Hardware',
    subtitle: 'Embedded vision, sensors & native tooling',
    technologies: [
      'Rust',
      'C',
      'C++',
      'C#',
      'Raspberry Pi',
      'ESP32',
      'Arduino',
    ],
  },
  {
    index: '03',
    title: 'Full-Stack & Cloud Deployment',
    subtitle: 'Web interfaces, APIs & persistence',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'Vue',
      'Flask',
      'Django',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Azure Cloud',
      'Heroku',
    ],
  },
] as const;

export function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="tech" className="scroll-mt-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              02 / CAPABILITIES &amp; STACK
            </p>
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Tech Stack
              </h2>
            </MaskedReveal>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            A diverse arsenal of technologies for building comprehensive
            solutions across model training, hardware, and production web apps.
          </p>
        </div>

        <div className="border border-border bg-background">
          {STACK_LAYERS.map((layer, index) => (
            <motion.div
              key={layer.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 lg:grid-cols-12 border-b border-border last:border-b-0"
            >
              <div className="lg:col-span-4 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-border bg-card">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-primary mb-2">
                  {layer.index} /
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-1">
                  {layer.title}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                  {layer.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-wrap items-center gap-x-1.5 gap-y-2.5">
                {layer.technologies.map((tech, techIdx) => (
                  <React.Fragment key={tech}>
                    <span className="px-2 py-1 text-sm sm:text-base font-medium text-foreground">
                      {tech}
                    </span>
                    {techIdx < layer.technologies.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-muted-foreground select-none"
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          ))}

          <div className="border-t border-border bg-card px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-medium">
              Specialization //
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-foreground">
              Computer Vision · Backend Architecture · Cloud Solutions
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/// <reference path="../../assets.d.ts" />
import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Lock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { MaskedReveal, SPRING_CRISP, VIEWPORT_CONFIG } from './EditorialReveal';
import { TestimonialPullQuote } from './Testimonials';

import marauderImg from '../../assets/marauder.png';
import portfolioImg from '../../assets/portfolio.png';
import tlsImg from '../../assets/tls.webp';
import tiktalkImg from '../../assets/tiktalk.png';
import jsonvizImg from '../../assets/jsonviz.png';
import scraperImg from '../../assets/scraper.png';
import cutterImg from '../../assets/cutter.png';
import orangeImg from '../../assets/orange.png';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  type: 'Personal Project' | 'Academic' | 'Contribution';
  status: 'ongoing' | 'finished';
  metricBadge?: string;
  domainLabel?: string;
  mediaClassName?: string;
  imgClassName?: string;
  showTestimonial?: boolean;
  description: string;
  tags: string[];
  image: string;
  github: string;
  private?: boolean;
  architectureNotes?: string[];
}

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'orange-classifier',
    index: '01',
    title: 'Orange Ripeness Quality Classifier',
    type: 'Academic',
    status: 'finished',
    metricBadge: '96% ACCURACY · 60 FPS · RASPBERRY PI',
    domainLabel: 'EDGE VISION',
    mediaClassName: 'bg-card',
    imgClassName: 'object-cover object-center',
    description:
      'YOLOv8-based classifier trained on a custom dataset to detect ripe, unripe or rotten oranges. Captures 360° views via conveyor belt; achieves 96% accuracy with ~3.4% variance at 60 FPS on Raspberry Pi.',
    tags: ['Python', 'Raspberry Pi', 'YOLOv8', 'OpenCV', 'MediaPipe'],
    image: orangeImg,
    github: 'https://github.com/dsrrmn',
    private: true,
    architectureNotes: [
      'Custom-trained YOLOv8 vision model evaluating 360° conveyor-belt captures.',
      'Real-time 60 FPS edge inference running on Raspberry Pi hardware.',
      'Achieves 96% classification accuracy with ~3.4% variance across ripe, unripe, and rotten states.',
    ],
  },
  {
    id: 'marauder',
    index: '02',
    title: 'Marauder',
    type: 'Personal Project',
    status: 'ongoing',
    metricBadge: 'AES-256 · RUST + TAURI · OFFLINE-FIRST',
    domainLabel: 'SECURITY TOOLING',
    mediaClassName: 'bg-card',
    imgClassName: 'object-contain p-6 sm:p-8',
    description:
      'Offline-first password manager with Python backend and browser extension. Features local encrypted storage, secure key derivation, and password generation. AES-256 encrypted vault with PBKDF2 key derivation.',
    tags: ['Python', 'Tauri', 'Rust', 'WebExtension'],
    image: marauderImg,
    github: 'https://github.com/dsrrmn/Marauder',
  },
  {
    id: 'touchless-lock-system',
    index: '03',
    title: 'Touchless Lock System',
    type: 'Academic',
    status: 'finished',
    metricBadge: '30 FPS · MEDIAPIPE + LBP',
    domainLabel: 'BIOMETRIC CV',
    mediaClassName: 'bg-card',
    imgClassName: 'object-contain p-4',
    showTestimonial: true,
    description:
      'Contributed computer vision pipeline, model training, and inference for touchless door lock system. Real-time palm detection with MediaPipe and LBP features. 30 FPS inference on standard hardware.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'SQLite'],
    image: tlsImg,
    github: 'https://github.com/dsrrmn/TLS',
  },
];

const ARCHIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'tiktalk',
    index: '04',
    title: 'TikTalk',
    type: 'Contribution',
    status: 'finished',
    description:
      'Contributed Socket.io configurations and security implementations for anonymous chat app serving Bicol University students. Real-time messaging for the student community.',
    tags: ['Next.js', 'TypeScript', 'Socket.io', 'Firebase'],
    image: tiktalkImg,
    github: 'https://github.com/zombiewav/randomchatforBU',
    private: true,
    architectureNotes: [
      'Real-time bidirectional Socket.io configuration for anonymous student rooms.',
      'Hardened messaging and session security rules backed by Firebase.',
      'Built on Next.js and TypeScript for Bicol University student traffic.',
    ],
  },
  {
    id: 'portfolio',
    index: '05',
    title: 'Portfolio',
    type: 'Personal Project',
    status: 'finished',
    description:
      'Clean, modern portfolio showcasing ML, computer vision, and full-stack work. Built with React, Vite, and Tailwind. Responsive layout with Motion animations.',
    tags: ['React', 'Vite', 'Tailwind', 'Motion'],
    image: portfolioImg,
    github: 'https://github.com/dsrrmn/Portfolio',
  },
  {
    id: 'web-scraper',
    index: '06',
    title: 'Web Scraper',
    type: 'Personal Project',
    status: 'ongoing',
    description:
      'Web scraping application with Flask API endpoints and asynchronous background jobs for automated data extraction. MySQL-backed persistence with configurable concurrency.',
    tags: ['Python', 'Flask', 'MySQL', 'Threading'],
    image: scraperImg,
    github: 'https://github.com/dsrrmn/scraper',
  },
  {
    id: 'json-visualizer',
    index: '07',
    title: 'JSON Visualizer',
    type: 'Personal Project',
    status: 'finished',
    description:
      'Interactive JSON data visualization tool with Streamlit and Tkinter UI for easy data exploration and analysis. Dual interface for web and desktop workflows.',
    tags: ['Python', 'Streamlit', 'Tkinter'],
    image: jsonvizImg,
    github: 'https://github.com/dsrrmn/JSON-Visualizer',
  },
  {
    id: 'bottle-strip-cutter',
    index: '08',
    title: 'Automatic Bottle Strip Cutter',
    type: 'Academic',
    status: 'finished',
    description:
      'Arduino-based automation for cutting plastic bottle strips safely and consistently. Uses an infrared sensor for detection and timing, with a motorized cutting mechanism for multi-purpose strips (craft, recycling, or prototyping).',
    tags: ['Arduino', 'C++', 'Infrared Sensor', 'Automation'],
    image: cutterImg,
    github: 'https://github.com/dsrrmn',
    private: true,
    architectureNotes: [
      'Arduino microcontroller programmed in C++ for deterministic motor control.',
      'Infrared sensor triggers feed detection and repeatable strip-cut timing.',
      'Designed for safe, consistent plastic strip harvesting for craft, recycling, and prototyping.',
    ],
  },
];

function StatusBadge({ status }: { status: 'ongoing' | 'finished' }) {
  const isOngoing = status === 'ongoing';
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full shrink-0 ${
          isOngoing
            ? 'bg-amber-600 dark:bg-amber-400'
            : 'bg-emerald-600 dark:bg-emerald-400'
        }`}
      />
      <span
        className={
          isOngoing
            ? 'text-amber-800 dark:text-amber-300'
            : 'text-foreground'
        }
      >
        {isOngoing ? 'Ongoing' : 'Finished'}
      </span>
    </span>
  );
}

function ProjectAction({
  project,
  onSelectSpecs,
}: {
  project: ProjectItem;
  onSelectSpecs: (project: ProjectItem, triggerEl: HTMLButtonElement) => void;
}) {
  if (project.private) {
    return (
      <button
        type="button"
        onClick={(e) => onSelectSpecs(project, e.currentTarget)}
        className="inline-flex min-h-11 md:min-h-9 items-center gap-1.5 py-2 -my-2 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap text-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <Lock size={13} className="text-primary shrink-0" />
        <span>View Specs</span>
        <ArrowUpRight size={14} className="shrink-0" />
      </button>
    );
  }

  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 md:min-h-9 items-center gap-1.5 py-2 -my-2 font-mono text-xs uppercase tracking-[0.12em] whitespace-nowrap text-foreground hover:text-primary transition-colors"
    >
      <span>Code</span>
      <ArrowUpRight size={14} className="shrink-0" />
    </a>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [hoveredArchive, setHoveredArchive] = useState<ProjectItem | null>(
    null,
  );
  const shouldReduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectSpecs = (
    project: ProjectItem,
    triggerEl: HTMLButtonElement,
  ) => {
    triggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="scroll-mt-24 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto border-x border-border px-6 sm:px-10 lg:px-12 py-20 md:py-28">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-4">
              04 / SELECTED WORK
            </p>
            <MaskedReveal>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
                Featured Case Studies
              </h2>
            </MaskedReveal>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Production vision pipelines, security tooling, and full-stack
            applications — from embedded hardware to cloud interfaces.
          </p>
        </div>

        {/* Tier 1: Unified Full-Width Horizontal Split Case Studies */}
        <div className="border border-border divide-y divide-border bg-background mb-16 md:mb-20">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`lg:col-span-7 relative border-b lg:border-b-0 lg:border-r border-border overflow-hidden h-64 sm:h-80 lg:h-[380px] ${project.mediaClassName ?? 'bg-card'}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${project.imgClassName ?? 'object-cover object-center'}`}
                  />
                  <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm border border-border px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-foreground">
                    CASE {project.index} // {project.type}
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      {project.metricBadge && (
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-primary border border-primary/40 bg-primary/5 px-2.5 py-1">
                          {project.metricBadge}
                        </span>
                      )}
                      <StatusBadge status={project.status} />
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground border-t border-border pt-4 mb-5">
                      {project.tags.map((tag, tagIdx) => (
                        <React.Fragment key={tag}>
                          <span className="text-foreground">{tag}</span>
                          {tagIdx < project.tags.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-muted-foreground"
                            >
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <ProjectAction
                        project={project}
                        onSelectSpecs={handleSelectSpecs}
                      />
                      {project.domainLabel && (
                        <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                          {project.domainLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {project.showTestimonial && <TestimonialPullQuote />}
            </motion.article>
          ))}
        </div>

        {/* Tier 2: Interactive Project Archive Index */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground mb-2">
                INDEX // 04—08
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                Project Archive
              </h3>
            </div>
            <p className="hidden lg:block font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              HOVER OR FOCUS A ROW FOR PREVIEW
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-background">
            <div className="lg:col-span-9 divide-y divide-border">
              {/* Desktop Column Headers */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-5 py-3 bg-card font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <div className="col-span-2">Category</div>
                <div className="col-span-3">Project</div>
                <div className="col-span-2 xl:col-span-3">Stack</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-3 xl:col-span-2 text-right">Action</div>
              </div>

              {ARCHIVE_PROJECTS.map((project) => {
                const isActive = hoveredArchive?.id === project.id;
                return (
                  <div
                    key={project.id}
                    onMouseEnter={() => setHoveredArchive(project)}
                    onMouseLeave={() =>
                      setHoveredArchive((prev) =>
                        prev?.id === project.id ? null : prev,
                      )
                    }
                    onFocus={() => setHoveredArchive(project)}
                    onBlur={(e) => {
                      if (
                        !e.currentTarget.contains(
                          e.relatedTarget as Node | null,
                        )
                      ) {
                        setHoveredArchive((prev) =>
                          prev?.id === project.id ? null : prev,
                        );
                      }
                    }}
                    className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-5 items-center transition-colors focus-within:bg-card ${
                      isActive ? 'bg-card' : 'hover:bg-card'
                    }`}
                  >
                    {/* Index / Category */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                        <span className="text-primary font-medium">
                          {project.index}
                        </span>{' '}
                        // {project.type}
                      </span>
                      <div className="md:hidden">
                        <StatusBadge status={project.status} />
                      </div>
                    </div>

                    {/* Project Title + Mobile Thumbnail */}
                    <div className="md:col-span-3 flex items-center gap-3">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="md:hidden h-10 w-16 object-contain bg-card border border-border flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-display text-lg font-bold text-foreground">
                          {project.title}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Stack */}
                    <div className="md:col-span-2 xl:col-span-3 font-mono text-xs text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      {project.tags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          <span className="text-foreground">{tag}</span>
                          {idx < project.tags.length - 1 && (
                            <span aria-hidden="true" className="text-muted-foreground">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Status (Desktop) */}
                    <div className="hidden md:flex md:col-span-2 items-center">
                      <StatusBadge status={project.status} />
                    </div>

                    {/* Action */}
                    <div className="md:col-span-3 xl:col-span-2 flex md:justify-end">
                      <ProjectAction
                        project={project}
                        onSelectSpecs={handleSelectSpecs}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Specimen Preview Pane (Desktop) */}
            <div className="hidden lg:flex lg:col-span-3 border-l border-border bg-card flex-col justify-between p-5">
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground pb-3 border-b border-border">
                <span>ARCHIVE SPECIMEN</span>
                <span>
                  {hoveredArchive ? `${hoveredArchive.index} / 08` : 'IDLE'}
                </span>
              </div>

              <div className="my-auto py-4">
                <AnimatePresence mode="wait">
                  {hoveredArchive ? (
                    <motion.div
                      key={hoveredArchive.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={SPRING_CRISP}
                      className="space-y-3"
                    >
                      <div className="border border-border bg-background aspect-video overflow-hidden flex items-center justify-center">
                        <img
                          src={hoveredArchive.image}
                          alt={hoveredArchive.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="font-display text-base font-bold text-foreground">
                          {hoveredArchive.title}
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                          {hoveredArchive.description}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="border border-dashed border-border aspect-video flex flex-col items-center justify-center p-4 text-center"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                        SELECT OR HOVER ROW
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-3 border-t border-border font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground flex items-center justify-between">
                <span>5 ARCHIVE ENTRIES</span>
                <span>INDEX 04—08</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Private Project Architecture Specs Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent
          onCloseAutoFocus={(e) => {
            if (triggerRef.current) {
              e.preventDefault();
              triggerRef.current.focus();
            }
          }}
          className="flex flex-col rounded-none border border-border bg-background text-foreground p-0 sm:max-w-2xl max-h-[90dvh] overflow-y-auto gap-0"
        >
          {selectedProject && (
            <>
              <div className="shrink-0 flex items-center justify-between border-b border-border bg-card min-h-12 px-6 py-3 pr-14 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <span>
                  SPEC SHEET {selectedProject.index} // {selectedProject.type}
                </span>
                <StatusBadge status={selectedProject.status} />
              </div>

              <div className="shrink-0 border-b border-border bg-card aspect-video w-full overflow-hidden flex items-center justify-center">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className={
                    selectedProject.id === 'orange-classifier'
                      ? 'w-full h-full object-cover object-center'
                      : 'w-full h-full object-contain'
                  }
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <DialogHeader className="text-left space-y-2">
                  {selectedProject.metricBadge && (
                    <span className="inline-block w-fit font-mono text-xs uppercase tracking-[0.12em] text-primary border border-primary/40 bg-primary/5 px-2.5 py-1">
                      {selectedProject.metricBadge}
                    </span>
                  )}
                  <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                {selectedProject.architectureNotes && (
                  <div className="border-t border-border pt-4 space-y-2">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      ARCHITECTURE HIGHLIGHTS
                    </p>
                    <ul className="space-y-1.5">
                      {selectedProject.architectureNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-sm text-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-primary mt-0.5"
                          >
                            →
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                    {selectedProject.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span className="text-foreground">{tag}</span>
                        {idx < selectedProject.tags.length - 1 && (
                          <span aria-hidden="true" className="text-muted-foreground">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    <Lock size={12} className="text-primary shrink-0" />
                    Private Repository
                  </span>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

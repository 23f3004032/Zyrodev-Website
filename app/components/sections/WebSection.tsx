'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { webProjects } from '../../lib/data';
import { Project } from '../../lib/types';
import LazyVideo from '../ui/LazyVideo';

interface WebSectionProps {
  onOpenPortfolio?: () => void;
}

const FEATURED_WEB_IDS = [
  { id: 'web-03', subtitle: 'EdTech Marketplace' },
  { id: 'web-04', subtitle: 'Enterprise HR Portal' },
  { id: 'web-16', subtitle: 'Global Trade Platform' },
  { id: 'web-01', subtitle: 'Luxury Event Platform' },
  { id: 'web-13', subtitle: 'Web3 & Fintech Suite' },
];

const featuredProjects = FEATURED_WEB_IDS.map((meta) => {
  const found = webProjects.find((p) => p.id === meta.id) || webProjects[0];
  return { ...found, subtitle: meta.subtitle };
});

function toSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function WebSection({ onOpenPortfolio }: WebSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [caseStudyProject, setCaseStudyProject] = useState<(Project & { subtitle?: string }) | null>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

  const activeProject = featuredProjects[activeIndex];

  useEffect(() => {
    if (!caseStudyProject) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCaseStudyProject(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [caseStudyProject]);

  // Sync mobile swipe scroll position with activeIndex so only 1 video decodes at a time
  const handleMobileScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.85;
    if (cardWidth <= 0) return;
    const nextIdx = Math.min(
      featuredProjects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  const techList = activeProject.techStack ? activeProject.techStack.split(' | ') : [];

  return (
    <section
      id="web-development"
      className="py-16 sm:py-20 lg:py-24 bg-ink-surface text-bone overflow-hidden relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 text-left">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-coral font-semibold mb-2">
            02 // Architectural Web
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-bone leading-none">
              Web Development
            </h2>
            <p className="text-bone/70 text-sm sm:text-base max-w-xl leading-relaxed">
              High-precision web platforms engineered for speed, resilience, and conversion across every viewport.
            </p>
          </div>
        </div>

        {/* MOBILE (< 640px): Swipeable Horizontal Card Carousel (1 active video at a time) */}
        <div className="sm:hidden">
          <div
            ref={mobileCarouselRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4 -mx-4 px-4"
          >
            {featuredProjects.map((project, idx) => {
              const stack = project.techStack ? project.techStack.split(' | ').slice(0, 3) : [];
              return (
                <div
                  key={project.id}
                  className="snap-center flex-none w-[85vw] rounded-2xl bg-ink-card border border-white/10 overflow-hidden flex flex-col"
                >
                  {/* Browser Top Bar */}
                  <div className="px-3.5 py-2.5 bg-ink border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-white/20" />
                      <span className="w-2 h-2 rounded-full bg-white/20" />
                      <span className="w-2 h-2 rounded-full bg-coral" />
                    </div>
                    <span className="font-mono text-[10px] text-bone/50 truncate ml-3">
                      zyrodev.com/work/{toSlug(project.title)}
                    </span>
                  </div>

                  {/* Native 21:10 Demo Preview (zero zoom/cropping) */}
                  <div className="relative aspect-[21/10] w-full bg-ink">
                    <LazyVideo
                      src={project.videoUrl || ''}
                      alt={project.title}
                      className="w-full h-full object-contain bg-ink"
                      sizes="(max-width: 640px) 100vw, 1280px"
                      active={idx === activeIndex}
                    />
                  </div>

                  {/* Subtle Taskbar Strip */}
                  <div className="px-3.5 py-1.5 bg-ink border-y border-white/10 flex items-center justify-between text-[9px] font-mono text-bone/45">
                    <span>HD PREVIEW</span>
                    <span>{project.subtitle}</span>
                  </div>

                  {/* Card Details */}
                  <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] text-coral uppercase tracking-wider mb-1">
                        {String(idx + 1).padStart(2, '0')} · {project.subtitle}
                      </div>
                      <h3 className="text-xl font-bold text-bone mb-2">{project.title}</h3>
                      <p className="text-bone/70 text-xs leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full border border-white/15 bg-white/5 font-mono text-[10px] text-bone/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setCaseStudyProject(project)}
                        className="w-full min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-xs tracking-wide transition-colors"
                      >
                        View Case Study
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1.5">
              {featuredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    mobileCarouselRef.current?.scrollTo({
                      left: idx * mobileCarouselRef.current.clientWidth * 0.85,
                      behavior: 'smooth',
                    });
                  }}
                  className="py-2 px-0.5"
                  aria-label={`Select ${proj.title}`}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-7 bg-coral' : 'w-2 bg-white/25'
                    }`}
                  />
                </button>
              ))}
            </div>
            {onOpenPortfolio && (
              <button
                type="button"
                onClick={onOpenPortfolio}
                className="px-4 py-2 min-h-[44px] rounded-full border border-white/25 text-bone text-xs font-medium hover:border-coral hover:text-coral transition-colors"
              >
                All {webProjects.length} Projects →
              </button>
            )}
          </div>
        </div>

        {/* TABLET (640px-1023px): Top Selector Pills + Full-Width Stage */}
        {/* LAPTOP & TV (>= 1024px): 38% Selector Rail + 62% Browser Preview Stage */}
        <div className="hidden sm:flex flex-col lg:flex-row gap-6 lg:gap-10 items-stretch">
          {/* Selector Rail / Pill Strip */}
          <div className="w-full lg:w-[38%] flex flex-col justify-between gap-6">
            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 hide-scrollbar">
              {featuredProjects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex-none lg:w-full text-left px-4 sm:px-5 py-3.5 lg:py-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 min-h-[44px] ${
                      isActive
                        ? 'bg-ink-card border-white/20 text-bone shadow-[0_12px_32px_rgba(0,0,0,0.35)]'
                        : 'bg-transparent border-white/5 hover:border-white/15 text-bone/60 hover:text-bone'
                    }`}
                  >
                    {/* Coral Active Left Bar */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-coral"
                      />
                    )}
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-sm font-bold flex-shrink-0 ${
                          isActive ? 'text-coral' : 'text-bone/35 group-hover:text-bone/60'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-base lg:text-lg font-bold truncate">
                          {project.title}
                        </div>
                        <div className="text-xs text-bone/55 truncate hidden lg:block">
                          {project.subtitle}
                        </div>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`hidden lg:inline-block text-sm transition-transform duration-200 ${
                        isActive ? 'text-coral translate-x-0.5' : 'text-bone/25 group-hover:text-bone/50'
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {onOpenPortfolio && (
              <button
                type="button"
                onClick={onOpenPortfolio}
                className="self-start px-6 py-3 min-h-[44px] rounded-full border border-white/25 hover:border-coral text-bone hover:text-coral text-sm font-medium transition-colors duration-200"
              >
                Browse All {webProjects.length} Web Projects →
              </button>
            )}
          </div>

          {/* Right Laptop / Browser Preview Stage (1 active video at a time) */}
          <div className="w-full lg:w-[62%] rounded-2xl bg-ink-card border border-white/10 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45)] flex flex-col">
            {/* Complete Top Browser Chrome (Tab Strip + Search/Address Bar) */}
            <div className="bg-ink border-b border-white/10">
              <div className="px-4 sm:px-5 pt-2.5 pb-1.5 flex items-center justify-between gap-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-coral" />
                </div>
                <div className="px-3 py-1 rounded-t-lg bg-ink-card border border-b-0 border-white/10 font-mono text-[11px] text-bone/80 truncate max-w-[220px]">
                  {activeProject.title} — Work
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-coral hidden sm:inline">
                  Local Demo
                </span>
              </div>
              <div className="px-4 sm:px-5 py-2 flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-bone/35 text-xs select-none" aria-hidden="true">
                  <span>←</span>
                  <span>→</span>
                  <span>↻</span>
                </div>
                <div className="flex-1 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 flex items-center justify-center gap-2 font-mono text-[11px] text-bone/65 truncate">
                  <svg className="w-3 h-3 text-coral flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span className="truncate">https://zyrodev.com/work/{toSlug(activeProject.title)}</span>
                </div>
              </div>
            </div>

            {/* Native 21:10 Demo Stage (matches 1280x610 recordings 1:1 with zero crop) */}
            <div className="relative aspect-[21/10] w-full bg-ink">
              <LazyVideo
                src={activeProject.videoUrl || ''}
                alt={activeProject.title}
                className="w-full h-full object-contain bg-ink"
                sizes="(max-width: 640px) 100vw, 1280px"
              />
            </div>

            {/* Minimalist Bottom Studio Taskbar Strip */}
            <div className="px-4 sm:px-5 py-1.5 bg-ink border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-bone/45 select-none">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm bg-coral/80" />
                <span>ZYRODEV STUDIO OS</span>
              </div>
              <div className="flex items-center gap-3">
                <span>1280×610 NATIVE</span>
                <span className="text-coral">● LIVE</span>
              </div>
            </div>

            {/* Brief, Tech Pills & CTA */}
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-t border-white/10">
              <div className="space-y-3 flex-1 min-w-0">
                <p className="text-bone/80 text-sm leading-relaxed">
                  {activeProject.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-bone/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCaseStudyProject(activeProject)}
                className="flex-none px-6 py-3 min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-sm tracking-wide shadow-[0_6px_20px_rgba(255,107,69,0.28)] transition-all duration-200 whitespace-nowrap"
              >
                View Case Study
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal (Warm Bone Editorial Dialog) */}
      <AnimatePresence>
        {caseStudyProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => setCaseStudyProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-2xl bg-bone text-ink rounded-3xl border border-ink/15 p-6 sm:p-8 shadow-2xl z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-bone-border">
                <span className="font-mono text-xs uppercase tracking-widest text-coral font-semibold">
                  Case Study // {caseStudyProject.subtitle || caseStudyProject.category}
                </span>
                <button
                  type="button"
                  onClick={() => setCaseStudyProject(null)}
                  className="w-10 h-10 rounded-full border border-ink/15 hover:bg-ink hover:text-bone flex items-center justify-center text-sm transition-colors"
                  aria-label="Close case study"
                >
                  ✕
                </button>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-ink mb-3">
                {caseStudyProject.title}
              </h3>
              <p className="text-ink-secondary text-sm sm:text-base leading-relaxed mb-5">
                {caseStudyProject.description}
              </p>

              {caseStudyProject.testimonial && (
                <div className="bg-coral/10 border border-coral/25 rounded-2xl p-4 mb-5">
                  <p className="text-ink text-sm italic leading-relaxed">
                    &ldquo;{caseStudyProject.testimonial}&rdquo;
                  </p>
                </div>
              )}

              {caseStudyProject.techStack && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {caseStudyProject.techStack.split(' | ').map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-ink/5 border border-ink/15 font-mono text-xs text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-bone-border">
                {onOpenPortfolio ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCaseStudyProject(null);
                      onOpenPortfolio();
                    }}
                    className="px-5 py-2.5 min-h-[44px] rounded-full bg-ink text-bone text-xs sm:text-sm font-semibold hover:bg-coral hover:text-ink transition-colors"
                  >
                    Open Full Portfolio →
                  </button>
                ) : (
                  <span />
                )}

                {caseStudyProject.link && (
                  <a
                    href={caseStudyProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 min-h-[44px] rounded-full border border-ink/25 text-ink text-xs sm:text-sm font-semibold hover:border-coral hover:text-coral transition-colors inline-flex items-center"
                  >
                    Visit Live Site ↗
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

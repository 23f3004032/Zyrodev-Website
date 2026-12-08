'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { mobileProjects, webProjects, aiProjects, internalProducts } from '@/app/lib/data';
import { Project } from '@/app/lib/types';
import { getPosterUrl } from '@/app/lib/utils';
import LazyVideo from '../ui/LazyVideo';

const BuildingIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18" />
    <path d="M6 12H4a2 2 0 0 0-2 2v8" />
    <path d="M18 12h2a2 2 0 0 1 2 2v8" />
    <path d="M10 6h4" />
    <path d="M10 10h4" />
    <path d="M10 14h4" />
    <path d="M10 18h4" />
  </svg>
);

const ScaleIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m16 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-2.24 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h18" />
  </svg>
);

const HospitalIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 6V2" />
    <path d="M9 12h6" />
    <path d="M12 9v6" />
    <path d="M19 14v8H5v-8" />
    <path d="M19 10a2 2 0 0 0-2-2h-3V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3H5a2 2 0 0 0-2 2v4" />
  </svg>
);

const FileTextIcon = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </svg>
);

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
}

const categories = [
  { id: 'web', name: 'Web Development' },
  { id: 'mobile', name: 'Mobile Apps' },
  { id: 'ai', name: 'AI/ML Solutions' },
  { id: 'products', name: 'Our Products' },
];

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2: BuildingIcon,
  Scale: ScaleIcon,
  Hospital: HospitalIcon,
  FileText: FileTextIcon,
};

export default function PortfolioModal({ isOpen, onClose, onOpenContact }: PortfolioModalProps) {
  const [activeCategory, setActiveCategory] = useState('web');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProject) {
          setSelectedProject(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, selectedProject, onClose]);

  const openContactModal = () => {
    onClose();
    if (onOpenContact) {
      setTimeout(() => onOpenContact(), 150);
    }
  };

  const getFilteredProjects = (): Project[] => {
    switch (activeCategory) {
      case 'web':
        return webProjects;
      case 'mobile':
        return mobileProjects;
      case 'ai':
        return aiProjects;
      case 'products':
        return internalProducts;
      default:
        return webProjects;
    }
  };

  const SelectedIcon = selectedProject?.iconName ? iconMap[selectedProject.iconName] : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-ink/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Zyrodev Portfolio"
            className="relative w-full h-[100dvh] sm:h-[90vh] max-w-6xl bg-bone text-ink sm:rounded-3xl border border-ink/15 shadow-2xl flex flex-col overflow-hidden z-10"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {selectedProject ? (
              <>
                {/* Detail Header */}
                <div className="px-5 py-4 sm:px-8 sm:py-5 border-b border-bone-border bg-bone flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="w-11 h-11 rounded-full bg-bone-elevated border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-bone transition-colors flex-none"
                      aria-label="Back to portfolio grid"
                    >
                      ←
                    </button>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-coral font-semibold">
                        {selectedProject.category}
                      </p>
                      <h2 className="text-lg sm:text-2xl font-black text-ink truncate">
                        {selectedProject.title}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-11 h-11 rounded-full bg-bone-elevated border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-bone transition-colors flex-none"
                    aria-label="Close portfolio modal"
                  >
                    ✕
                  </button>
                </div>

                {/* Detail Body */}
                <div data-lenis-prevent className="overflow-y-auto flex-1 p-5 sm:p-8">
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Media Column */}
                    <div className="w-full lg:w-auto flex-shrink-0 mx-auto">
                      {selectedProject.category === 'Our Products' ? (
                        <div className="w-full sm:w-[440px] aspect-[21/10] rounded-2xl bg-bone-elevated border border-bone-border flex flex-col items-center justify-center p-6 text-center">
                          {SelectedIcon && (
                            <div className="text-coral mb-3">
                              <SelectedIcon size={64} />
                            </div>
                          )}
                          <h3 className="text-lg font-bold text-ink">{selectedProject.title}</h3>
                        </div>
                      ) : selectedProject.type === 'mobile' ? (
                        <div className="mx-auto w-[230px] sm:w-[250px] aspect-[9/16] rounded-2xl overflow-hidden bg-ink border border-ink/15 shadow-xl">
                          <LazyVideo
                            src={selectedProject.videoUrl || ''}
                            alt={selectedProject.title}
                            className="w-full h-full object-contain bg-ink"
                            sizes="280px"
                          />
                        </div>
                      ) : (
                        <div className="w-full lg:w-[480px] xl:w-[540px] aspect-[21/10] rounded-2xl overflow-hidden bg-ink border border-ink/15 shadow-xl">
                          <LazyVideo
                            src={selectedProject.videoUrl || ''}
                            alt={selectedProject.title}
                            className="w-full h-full object-contain bg-ink"
                            sizes="(max-width: 1024px) 92vw, 600px"
                          />
                        </div>
                      )}
                    </div>

                    {/* Info Column */}
                    <div className="flex-1 space-y-5 text-left">
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-2">
                          Project Overview
                        </h3>
                        <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                          {selectedProject.description}
                        </p>
                      </div>

                      {selectedProject.techStack && (
                        <div>
                          <h3 className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-2">
                            Tech Stack
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.techStack.split(' | ').map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 rounded-full bg-ink/5 border border-ink/15 font-mono text-xs text-ink"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedProject.testimonial && (
                        <div className="rounded-2xl bg-coral/10 border border-coral/25 p-4">
                          <h3 className="font-mono text-[11px] uppercase tracking-wider text-coral font-semibold mb-1.5">
                            {selectedProject.category === 'Our Products' ? 'Operational Scope' : 'Client Feedback'}
                          </h3>
                          <p className="text-ink text-sm italic leading-relaxed">
                            &ldquo;{selectedProject.testimonial}&rdquo;
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {selectedProject.category === 'Our Products' ? (
                          <button
                            type="button"
                            onClick={openContactModal}
                            className="px-6 py-3 min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-sm transition-colors"
                          >
                            Request a Demo →
                          </button>
                        ) : selectedProject.link ? (
                          <a
                            href={selectedProject.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-sm transition-colors inline-flex items-center"
                          >
                            Visit Live Project ↗
                          </a>
                        ) : null}

                        <button
                          type="button"
                          onClick={openContactModal}
                          className="px-5 py-3 min-h-[44px] rounded-full border border-ink/20 hover:border-coral text-ink hover:text-coral font-semibold text-sm transition-colors"
                        >
                          Build Something Similar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Grid Header */}
                <div className="px-5 py-4 sm:px-8 sm:py-6 border-b border-bone-border bg-bone flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral font-semibold mb-1">
                      Selected Works
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
                      Our Portfolio
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-11 h-11 rounded-full bg-bone-elevated border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-bone transition-colors flex-none"
                    aria-label="Close portfolio modal"
                  >
                    ✕
                  </button>
                </div>

                {/* Category Filter Tabs */}
                <div className="px-5 sm:px-8 py-3 border-b border-bone-border bg-bone-elevated/60">
                  <div className="flex gap-2 overflow-x-auto hide-scrollbar">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex-none px-4 py-2 min-h-[40px] rounded-full font-mono text-xs font-semibold transition-all ${
                          activeCategory === category.id
                            ? 'bg-coral text-ink shadow-sm'
                            : 'bg-bone border border-bone-border text-ink-secondary hover:border-ink/30 hover:text-ink'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Poster-First Projects Grid (Zero Simultaneous Videos) */}
                <div data-lenis-prevent className="flex-1 overflow-y-auto p-4 sm:p-8">
                  {activeCategory === 'mobile' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {getFilteredProjects().map((project) => {
                        const poster = project.image || getPosterUrl(project.videoUrl);
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group relative overflow-hidden rounded-2xl cursor-pointer border border-bone-border bg-ink aspect-[9/16] text-left"
                          >
                            {poster && (
                              <Image
                                src={poster}
                                alt={project.title}
                                fill
                                quality={90}
                                sizes="(max-width: 640px) 45vw, 240px"
                                className="object-contain bg-ink transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            )}
                            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink via-ink/80 to-transparent">
                              <div className="text-bone font-bold text-xs sm:text-sm truncate">
                                {project.title}
                              </div>
                              <div className="font-mono text-[10px] text-coral mt-0.5">
                                View Demo →
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {getFilteredProjects().map((project) => {
                        const IconComponent = project.iconName ? iconMap[project.iconName] : null;
                        const poster = project.image || getPosterUrl(project.videoUrl);

                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="group relative overflow-hidden rounded-2xl cursor-pointer border border-bone-border bg-bone-elevated hover:border-coral/60 transition-all text-left flex flex-col"
                          >
                            {project.category === 'Our Products' ? (
                              <div className="w-full aspect-[21/10] bg-bone flex flex-col items-center justify-center p-5 text-center border-b border-bone-border">
                                {IconComponent && (
                                  <div className="text-coral group-hover:scale-110 transition-transform duration-300">
                                    <IconComponent size={48} />
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="relative w-full aspect-[21/10] bg-ink overflow-hidden">
                                {poster && (
                                  <Image
                                    src={poster}
                                    alt={project.title}
                                    fill
                                    quality={90}
                                    sizes="(max-width: 768px) 92vw, 420px"
                                    className="object-contain bg-ink transition-transform duration-300 group-hover:scale-[1.03]"
                                  />
                                )}
                              </div>
                            )}
                            <div className="p-4 flex items-center justify-between gap-2 w-full">
                              <span className="font-bold text-sm text-ink truncate group-hover:text-coral transition-colors">
                                {project.title}
                              </span>
                              <span className="font-mono text-xs text-coral flex-none">→</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

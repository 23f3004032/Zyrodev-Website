'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../lib/types';
import PhoneMockup from './PhoneMockup';
import CustomButton from './ui/CustomButton';
import LazyVideo from './ui/LazyVideo';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (project) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const techList = project.technologies?.length
    ? project.technologies
    : project.techStack
    ? project.techStack.split(' | ')
    : [];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 bg-ink/80 backdrop-blur-md z-50 flex items-end sm:items-center justify-center sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          ref={modalRef}
          layoutId={project.id}
          className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[90vh] max-w-5xl bg-bone text-ink sm:rounded-3xl border border-ink/15 overflow-y-auto shadow-2xl"
          data-lenis-prevent
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-bone-elevated border border-ink/15 flex items-center justify-center text-ink hover:bg-ink hover:text-bone transition-colors"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>

          <div className="flex flex-col lg:flex-row">
            {/* Media Pane */}
            <div className="lg:w-1/2 p-6 sm:p-8 bg-bone-elevated border-b lg:border-b-0 lg:border-r border-bone-border flex items-center justify-center">
              {project.type === 'mobile' ? (
                <PhoneMockup videoUrl={project.videoUrl || ''} title={project.title} />
              ) : (
                <div className="w-full aspect-[21/10] rounded-2xl overflow-hidden bg-ink border border-ink/10">
                  <LazyVideo
                    src={project.videoUrl || ''}
                    alt={project.title}
                    className="w-full h-full object-contain bg-ink"
                    sizes="(max-width: 1024px) 92vw, 600px"
                  />
                </div>
              )}
            </div>

            {/* Details Pane */}
            <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center gap-5">
              <div>
                <span className="inline-block px-3 py-1 bg-coral text-ink text-[11px] font-mono font-bold rounded-full uppercase tracking-wider">
                  {project.category}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-ink mt-3">{project.title}</h2>
              </div>

              {project.description && (
                <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>
              )}

              {techList.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-ink/5 border border-ink/15 rounded-full font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {(project.projectLink || project.link) && (
                  <CustomButton
                    variant="primary"
                    size="md"
                    onClick={() => window.open(project.projectLink || project.link, '_blank')}
                  >
                    Visit Live Site ↗
                  </CustomButton>
                )}
                <CustomButton variant="ghost" size="md" onClick={onClose}>
                  Close
                </CustomButton>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

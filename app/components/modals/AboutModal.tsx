'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FounderProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  subline: string;
  focus: string[];
  linkedinUrl: string;
}

const founders: FounderProfile[] = [
  {
    id: 'ankit',
    name: 'Ankit',
    role: 'Co-Founder & CEO',
    initials: 'A',
    subline: 'Brand strategy, client relations, and full-stack product delivery across global engagements.',
    focus: ['Brand Strategy', 'Client Relations', 'Full-Stack Engineering'],
    linkedinUrl: 'https://www.linkedin.com/in/ankit-singh-117925249/',
  },
  {
    id: 'devanshu',
    name: 'Devanshu Bhatnagar',
    role: 'Co-Founder & CTO',
    initials: 'DB',
    subline: 'Full-stack systems architecture, scalable backend engineering, and production AI/ML pipelines.',
    focus: ['Systems Architecture', 'Backend & Cloud', 'AI/ML Systems'],
    linkedinUrl: 'https://www.linkedin.com/in/devanshu-bhatnagar/',
  },
];

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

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
            aria-labelledby="about-modal-title"
            className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[90vh] max-w-3xl bg-bone text-ink sm:rounded-3xl border border-ink/15 shadow-2xl flex flex-col overflow-hidden z-10"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="px-6 py-5 sm:px-8 sm:py-6 border-b border-bone-border bg-bone flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-coral font-semibold mb-1">
                  Leadership // Zyrodev
                </p>
                <h2 id="about-modal-title" className="text-2xl sm:text-3xl font-black tracking-tight text-ink">
                  Meet the Founders
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 rounded-full border border-ink/15 bg-bone-elevated hover:bg-ink hover:text-bone text-ink flex items-center justify-center text-sm transition-colors flex-none"
                aria-label="Close about modal"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div data-lenis-prevent className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {founders.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl bg-bone-elevated border border-bone-border p-6 flex flex-col justify-between gap-5 hover:border-coral/50 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-ink text-bone flex items-center justify-center font-mono text-sm font-bold flex-none border border-coral/40">
                          {member.initials}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-ink truncate">{member.name}</h3>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-coral font-semibold">
                            {member.role}
                          </p>
                        </div>
                      </div>

                      <p className="text-ink-secondary text-sm leading-relaxed">
                        {member.subline}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {member.focus.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-ink/5 border border-ink/10 font-mono text-[10px] text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-bone-border">
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2 min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-xs transition-colors"
                      >
                        <span>View LinkedIn</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

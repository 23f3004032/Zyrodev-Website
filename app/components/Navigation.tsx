'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface NavigationProps {
  onOpenModal: (modalName: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

const navLinks = [
  { id: 'portfolio', name: 'Portfolio', modal: 'portfolio' },
  { id: 'about', name: 'About', modal: 'about' },
  { id: 'contact', name: 'Contact', modal: 'contact' },
];

export default function Navigation({ onOpenModal, onScrollToSection }: NavigationProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setIsVisible(window.scrollY < 100 || isMobileMenuOpen);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: '-120%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-120%' }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        >
          <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 max-w-[1680px]">
            <nav
              onMouseLeave={() => setHoveredLink(null)}
              className="pointer-events-auto relative flex items-center justify-between px-4 sm:px-6 py-2 rounded-full bg-bone/85 backdrop-blur-md border border-ink/15 shadow-[0_8px_30px_rgba(11,11,12,0.08)]"
              aria-label="Primary Navigation"
            >
              {/* Left: Standalone New Zyrodev Logo */}
              <div className="flex flex-1 items-center justify-start">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onScrollToSection('hero');
                  }}
                  className="flex items-center cursor-pointer group min-h-[44px] px-1 rounded-full transition-transform duration-200 hover:scale-[1.03]"
                  aria-label="Zyrodev Home"
                >
                  <Image
                    src="/logo.svg"
                    alt="Zyrodev"
                    width={96}
                    height={55}
                    priority
                    className="h-8 sm:h-9 w-auto select-none"
                  />
                </button>
              </div>

              {/* Center: Navigation Links (Tablet, Laptop, TV) */}
              <div className="hidden md:flex flex-1 items-center justify-center gap-4 lg:gap-8">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onOpenModal(link.modal)}
                    onMouseEnter={() => setHoveredLink(link.id)}
                    className="relative px-5 py-2.5 min-h-[44px] text-sm font-semibold text-ink-secondary hover:text-ink transition-colors duration-200 rounded-full"
                  >
                    {hoveredLink === link.id && (
                      <motion.div
                        className="absolute inset-0 bg-coral/15 border border-coral/35 rounded-full"
                        layoutId="navbar-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                ))}
              </div>

              {/* Right: Coral CTA Pill + Mobile Menu Toggle */}
              <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenModal('meeting');
                  }}
                  className="px-4 sm:px-6 py-2.5 min-h-[44px] rounded-full bg-coral hover:bg-coral-hover text-ink font-semibold text-xs sm:text-sm tracking-wide whitespace-nowrap shadow-[0_4px_14px_rgba(255,107,69,0.28)] hover:shadow-[0_6px_20px_rgba(255,107,69,0.4)] transition-all duration-200 select-none"
                >
                  <span className="md:hidden">Connect</span>
                  <span className="hidden md:inline">Book Meeting</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="flex flex-col justify-center items-center gap-1.5 w-11 h-11 md:hidden text-ink rounded-full hover:bg-ink/5 transition-colors"
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  <span
                    className={`h-[2px] bg-ink rounded-full transition-all duration-300 ${
                      isMobileMenuOpen ? 'w-5 rotate-45 translate-y-[4px]' : 'w-5'
                    }`}
                  />
                  <span
                    className={`h-[2px] bg-ink rounded-full transition-all duration-300 ${
                      isMobileMenuOpen ? 'w-5 -rotate-45 -translate-y-[4px]' : 'w-4'
                    }`}
                  />
                </button>
              </div>
            </nav>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-auto md:hidden mt-2 p-3 rounded-2xl bg-bone-elevated/95 backdrop-blur-lg border border-ink/15 shadow-[0_16px_40px_rgba(11,11,12,0.12)]"
                >
                  <div className="flex flex-col space-y-1">
                    {navLinks.map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => {
                          onOpenModal(link.modal);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 min-h-[44px] text-base font-semibold text-ink hover:bg-coral/15 rounded-xl transition-colors duration-200 flex items-center justify-between"
                      >
                        <span>{link.name}</span>
                        <span className="text-coral text-sm" aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
}

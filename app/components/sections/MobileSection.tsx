'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mobileProjects } from '../../lib/data';
import PhoneMockup from '../PhoneMockup';

export default function MobileSection() {
  const [currentAppIndex, setCurrentAppIndex] = useState(0);
  const [isManualMode, setIsManualMode] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const currentApp = mobileProjects[currentAppIndex];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const triggerFlip = useCallback(() => {
    if (!reducedMotion) {
      setIsFlipping(true);
    }
  }, [reducedMotion]);

  // Auto-advance when current app's video completes all its screens (until user clicks controls)
  const handleAutoNext = useCallback(() => {
    if (isManualMode || reducedMotion) return;
    triggerFlip();
    setCurrentAppIndex((prev) => (prev + 1) % mobileProjects.length);
  }, [isManualMode, reducedMotion, triggerFlip]);

  // Manual controls lock auto-advance permanently so user stays in control
  const handleManualPrev = () => {
    setIsManualMode(true);
    triggerFlip();
    setCurrentAppIndex((prev) => (prev - 1 + mobileProjects.length) % mobileProjects.length);
  };

  const handleManualNext = () => {
    setIsManualMode(true);
    triggerFlip();
    setCurrentAppIndex((prev) => (prev + 1) % mobileProjects.length);
  };

  const handleSelectDot = (index: number) => {
    setIsManualMode(true);
    if (index !== currentAppIndex) {
      triggerFlip();
      setCurrentAppIndex(index);
    }
  };

  const techList = currentApp.techStack ? currentApp.techStack.split(' | ') : [];

  return (
    <section
      id="mobile-apps"
      className="py-16 sm:py-20 lg:py-24 bg-bone text-ink overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl">
        {/* Editorial Section Header */}
        <div className="mb-10 sm:mb-14 lg:mb-16 text-left">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-coral font-semibold mb-2">
            01 // Mobile Engineering
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-ink leading-none">
              Mobile Applications
            </h2>
            <p className="text-ink-secondary text-sm sm:text-base max-w-xl leading-relaxed">
              Crafting fluid, native-grade mobile products engineered for speed, offline resilience, and everyday clarity.
            </p>
          </div>
        </div>

        {/* Split Layout: Phone Left, Editorial Details Right */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* Phone Frame with Zero-Blur Synced 3D Flip */}
          <div
            className="w-full lg:w-[44%] flex justify-center items-center"
            style={isFlipping ? { perspective: '1100px' } : undefined}
          >
            <motion.div
              key={currentApp.id}
              initial={reducedMotion ? false : { rotateY: -75, opacity: 0.25, scale: 0.92 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => setIsFlipping(false)}
              style={isFlipping ? { transformStyle: 'preserve-3d', willChange: 'transform, opacity' } : undefined}
              className="flex justify-center"
            >
              <PhoneMockup
                videoUrl={currentApp.videoUrl || ''}
                title={currentApp.title}
                loop={isManualMode || reducedMotion}
                onEnded={isManualMode || reducedMotion ? undefined : handleAutoNext}
              />
            </motion.div>
          </div>

          {/* Right Side: App Details (Staggered Bottom-Up Cascade Synced with Flip) */}
          <div className="w-full lg:w-[56%]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentApp.id}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10, transition: { duration: 0.15, ease: 'easeIn' } }}
                className="space-y-5 sm:space-y-6"
              >
                {/* 1. App Title */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-ink">
                    {currentApp.title}
                  </h3>
                </motion.div>

                {/* 2. About the App Card */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-bone-elevated rounded-2xl p-5 sm:p-6 border border-bone-border"
                >
                  <h4 className="font-mono text-xs uppercase tracking-widest text-ink-muted font-semibold mb-2">
                    About the App
                  </h4>
                  <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
                    {currentApp.description}
                  </p>
                </motion.div>

                {/* 3. Customer Testimonial Card (Soft Coral Tint) */}
                {currentApp.testimonial && (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-coral/10 rounded-2xl p-5 sm:p-6 border border-coral/25"
                  >
                    <div className="flex items-start gap-3">
                      <svg
                        className="w-6 h-6 text-coral flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                      <div>
                        <p className="text-ink text-sm sm:text-base leading-relaxed italic">
                          &ldquo;{currentApp.testimonial}&rdquo;
                        </p>
                        <div className="flex items-center gap-1 mt-3" aria-label="5 out of 5 stars">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-4 h-4 text-coral fill-current"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                            >
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. Tech Stack Pills */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-wrap gap-2"
                >
                  {techList.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 bg-ink/5 text-ink font-mono text-xs font-medium rounded-full border border-ink/15"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Symmetrical Navigation Bar: [Left Arrow] --- [Centered Dots] --- [Right Arrow] */}
            <div className="mt-7 pt-5 border-t border-bone-border flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleManualPrev}
                className="w-11 h-11 flex-none rounded-full border border-ink/25 bg-bone-elevated hover:bg-ink hover:text-bone text-ink flex items-center justify-center transition-colors duration-200"
                aria-label="Previous mobile app"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex-1 flex items-center justify-center gap-1 sm:gap-1.5 overflow-x-auto hide-scrollbar">
                {mobileProjects.map((proj, index) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelectDot(index)}
                    className="py-2 px-0.5 flex items-center flex-shrink-0"
                    aria-label={`View ${proj.title}`}
                    aria-current={index === currentAppIndex ? 'true' : undefined}
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        index === currentAppIndex
                          ? 'w-7 sm:w-8 bg-coral'
                          : 'w-2 bg-ink/20 hover:bg-ink/40'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleManualNext}
                className="w-11 h-11 flex-none rounded-full border border-ink/25 bg-bone-elevated hover:bg-ink hover:text-bone text-ink flex items-center justify-center transition-colors duration-200"
                aria-label="Next mobile app"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

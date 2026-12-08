'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clientTestimonials } from '../../lib/data';
import { TestimonialItem } from '../../lib/types';

export default function TestimonialsSection() {
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>({});
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const toggleTranslation = (id: string) => {
    setTranslatedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const cardW = el.clientWidth * 0.85;
    if (cardW <= 0) return;
    const next = Math.min(
      clientTestimonials.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardW))
    );
    if (next !== mobileIndex) setMobileIndex(next);
  };

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 bg-ink-surface text-bone border-t border-white/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 text-left">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-coral font-semibold mb-2">
            05 // Client Voices
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight text-bone leading-none">
              Client Testimonials
            </h2>
            <p className="text-bone/70 text-sm sm:text-base max-w-xl leading-relaxed">
              Feedback from founders and teams we&apos;ve partnered with across India and globally—in English and Hindi.
            </p>
          </div>
        </div>

        {/* MOBILE (< 640px): Horizontal Swipeable Carousel */}
        <div className="sm:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4 -mx-4 px-4"
          >
            {clientTestimonials.map((item) => (
              <div key={item.id} className="snap-center flex-none w-[85vw]">
                <TestimonialCard
                  item={item}
                  showEnglish={Boolean(translatedIds[item.id])}
                  onToggle={() => toggleTranslation(item.id)}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-2">
            {clientTestimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileIndex(idx);
                  mobileTrackRef.current?.scrollTo({
                    left: idx * mobileTrackRef.current.clientWidth * 0.85,
                    behavior: 'smooth',
                  });
                }}
                className="py-2 px-0.5"
                aria-label={`View testimonial from ${item.author}`}
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === mobileIndex ? 'w-7 bg-coral' : 'w-2 bg-white/25'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* TABLET (2-col) & LAPTOP/TV (3-col) Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {clientTestimonials.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
              showEnglish={Boolean(translatedIds[item.id])}
              onToggle={() => toggleTranslation(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  showEnglish,
  onToggle,
}: {
  item: TestimonialItem;
  showEnglish: boolean;
  onToggle: () => void;
}) {
  const isHindi = item.language === 'hi' && Boolean(item.englishTranslation);
  const displayedQuote = isHindi && showEnglish ? item.englishTranslation! : item.originalQuote;

  return (
    <article className="h-full rounded-2xl bg-ink-card border border-white/10 p-6 flex flex-col justify-between gap-6 hover:border-coral/35 transition-colors duration-200">
      <div className="space-y-4">
        {/* Top Row: Stars + Project Tag */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
            {[...Array(item.rating)].map((_, i) => (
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

          <span className="font-mono text-[10px] uppercase tracking-wider text-bone/55 truncate">
            {item.project}
          </span>
        </div>

        {/* Quote Text with Smooth Toggle */}
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={showEnglish ? 'en' : 'orig'}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="text-bone/90 text-sm sm:text-[15px] leading-relaxed"
          >
            &ldquo;{displayedQuote}&rdquo;
          </motion.blockquote>
        </AnimatePresence>

        {/* Hindi -> Read in English Toggle */}
        {isHindi && (
          <div>
            <button
              type="button"
              onClick={onToggle}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 min-h-[36px] rounded-full bg-coral/15 border border-coral/35 text-coral hover:bg-coral hover:text-ink font-mono text-[11px] font-semibold transition-colors duration-200"
            >
              <span>{showEnglish ? 'हिन्दी में पढ़ें' : 'Read in English'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Author Metadata */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-bold text-bone text-sm truncate">{item.author}</div>
          <div className="text-xs text-bone/55 truncate">
            {item.role} · {item.company}
          </div>
        </div>
        {item.language === 'hi' && (
          <span className="flex-none px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-bone/60">
            HI
          </span>
        )}
      </div>
    </article>
  );
}

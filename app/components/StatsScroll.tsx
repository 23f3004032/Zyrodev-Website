'use client';

import { useRef, useEffect, useState } from 'react';

const statsData = [
  { labelTop: 'Website', labelBottom: 'Development', count: '37', status: 'Delivered' },
  { labelTop: 'Mobile', labelBottom: 'Applications', count: '18', status: 'Engineered' },
  { labelTop: 'Our Own', labelBottom: 'Products', count: '04', status: 'Launched' },
];

export default function StatsScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<HTMLDivElement>(null);
  const leftLabelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const rightLabelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const numberContainer = numbersRef.current;
    if (!container || !numberContainer) return;

    let rafId = 0;

    const updatePositions = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const scrollRange = rect.height - window.innerHeight;
      if (scrollRange <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollRange));
      const rawVal = progress * 2;

      const getSnappedIndex = (val: number) => {
        const integer = Math.floor(val);
        const fractional = val - integer;
        const transitionThreshold = 0.3;

        if (fractional < 0.5 - transitionThreshold) {
          return integer;
        }
        if (fractional > 0.5 + transitionThreshold) {
          return integer + 1;
        }
        const t = (fractional - (0.5 - transitionThreshold)) / (2 * transitionThreshold);
        const eased = t * t * (3 - 2 * t);
        return integer + eased;
      };

      const snappedIndex = getSnappedIndex(rawVal);

      numberContainer.style.transform = `translateY(-${snappedIndex * (100 / 3)}%)`;

      for (let i = 0; i < 3; i++) {
        const opacity = Math.max(0, 1 - Math.abs(snappedIndex - i));

        const leftEl = leftLabelsRef.current[i];
        if (leftEl) {
          leftEl.style.opacity = `${opacity}`;
          leftEl.style.transform = `translate(-50%, -50%) translateY(${(1 - opacity) * 14}px)`;
        }

        const rightEl = rightLabelsRef.current[i];
        if (rightEl) {
          rightEl.style.opacity = `${opacity}`;
          rightEl.style.transform = `translate(-50%, -50%) translateY(${(1 - opacity) * 14}px)`;
        }
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updatePositions);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updatePositions();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="relative bg-bone text-ink py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {statsData.map((item) => (
            <div
              key={item.count}
              className="rounded-3xl bg-bone-elevated border border-bone-border p-6 flex flex-col items-center text-center gap-3"
            >
              <div className="text-xl font-bold tracking-tight text-ink">
                {item.labelTop} {item.labelBottom}
              </div>
              <div className="w-44 h-24 rounded-full bg-ink border border-coral/35 flex items-center justify-center shadow-[0_0_24px_rgba(255,107,69,0.5),0_0_56px_rgba(255,107,69,0.24)]">
                <span className="text-5xl font-black text-coral leading-none">
                  {item.count}
                </span>
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[260vh] md:h-[240vh] lg:h-[300vh] relative bg-bone text-ink"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-8 lg:px-12">
        {/* Subtle Architectural Grid Mesh */}
        <div className="pointer-events-none -z-10 absolute inset-0 bg-[linear-gradient(to_right,rgba(11,11,12,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,12,0.05)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Responsive: Vertical Stack on Mobile, Non-Overlapping 3-Col Grid on Tablet/Laptop/TV */}
        <div className="w-full max-w-[100rem] mx-auto flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-center gap-7 md:gap-8 lg:gap-12">
          {/* Category Titles */}
          <div className="w-full h-20 md:h-36 lg:h-48 relative min-w-0">
            {statsData.map((item, i) => (
              <div
                key={item.count}
                ref={(el) => {
                  leftLabelsRef.current[i] = el;
                }}
                style={{ opacity: i === 0 ? 1 : 0 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center md:text-right text-3xl md:text-3xl lg:text-5xl 2xl:text-6xl font-bold tracking-tight text-ink select-none pointer-events-none leading-tight"
              >
                {item.labelTop}
                <br />
                {item.labelBottom}
              </div>
            ))}
          </div>

          {/* Center Matte Ink Capsule with Radiating Coral Glow (no dark outer border) */}
          <div className="relative flex-none flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full bg-coral/40 blur-xl"
            />
            <div className="relative w-56 md:w-52 lg:w-[22rem] xl:w-96 h-28 md:h-36 lg:h-48 rounded-full bg-ink border border-coral/35 shadow-[0_0_24px_rgba(255,107,69,0.55),0_0_60px_rgba(255,107,69,0.28)] overflow-hidden select-none">
              <div
                ref={numbersRef}
                className="flex flex-col select-none pointer-events-none w-full transition-transform duration-75 ease-out"
              >
                {statsData.map((item) => (
                  <div
                    key={item.count}
                    className="text-6xl md:text-7xl lg:text-9xl font-black text-coral flex items-center justify-center h-28 md:h-36 lg:h-48 w-full"
                  >
                    {item.count}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Status Labels */}
          <div className="w-full h-12 md:h-36 lg:h-48 relative min-w-0">
            {statsData.map((item, i) => (
              <div
                key={item.count}
                ref={(el) => {
                  rightLabelsRef.current[i] = el;
                }}
                style={{ opacity: i === 0 ? 1 : 0 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center md:text-left text-2xl md:text-2xl lg:text-4xl 2xl:text-5xl font-semibold text-ink-secondary tracking-wider select-none pointer-events-none"
              >
                {item.status}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

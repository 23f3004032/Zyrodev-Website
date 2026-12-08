'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { internalProducts } from '../../lib/data';

// Clockwise order around the dial:
// 01: Top-Left (270deg), 02: Top-Right (360deg), 03: Bottom-Right (450deg), 04: Bottom-Left (540deg)
const DIAL_TICKS = Array.from({ length: 24 }, (_, i) => {
  const rad = (i * 15 * Math.PI) / 180;
  const isMajor = i % 6 === 0;
  const rInner = isMajor ? 99 : 103;
  const rOuter = 110;
  return {
    x1: +(120 + rInner * Math.sin(rad)).toFixed(1),
    y1: +(120 - rInner * Math.cos(rad)).toFixed(1),
    x2: +(120 + rOuter * Math.sin(rad)).toFixed(1),
    y2: +(120 - rOuter * Math.cos(rad)).toFixed(1),
    isMajor,
  };
});

export default function OurProducts() {
  const [nearestIndex, setNearestIndex] = useState(0);
  const [isClickTransition, setIsClickTransition] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const desktopDialRef = useRef<SVGSVGElement>(null);
  const tabletDialRef = useRef<SVGSVGElement>(null);
  const mobileDialRef = useRef<SVGSVGElement>(null);

  const desktopCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabletCardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const nearestRef = useRef(0);
  const lockedPosRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const applyCardGroup = useCallback((cards: (HTMLButtonElement | null)[], clamped: number) => {
    for (let i = 0; i < 4; i++) {
      const card = cards[i];
      if (!card) continue;

      const dist = Math.abs(clamped - i);
      const intensity = Math.max(0, 1 - dist);

      const r = Math.round(216 + (255 - 216) * intensity);
      const g = Math.round(211 + (107 - 211) * intensity);
      const b = Math.round(200 + (69 - 200) * intensity);

      card.style.borderColor = `rgb(${r}, ${g}, ${b})`;
      card.style.opacity = `${(0.68 + intensity * 0.32).toFixed(3)}`;
      card.style.transform = `scale(${(0.985 + intensity * 0.02).toFixed(4)})`;
      card.style.boxShadow =
        intensity > 0.02
          ? `0 16px 38px rgba(255, 107, 69, ${(intensity * 0.22).toFixed(3)}), 0 0 ${Math.round(
              intensity * 20
            )}px rgba(255, 107, 69, ${(intensity * 0.18).toFixed(3)})`
          : 'none';
    }
  }, []);

  const applyVisualPosition = useCallback(
    (pos: number) => {
      const clamped = Math.max(0, Math.min(3, pos));
      const angle = 270 + clamped * 90;

      [desktopDialRef.current, tabletDialRef.current, mobileDialRef.current].forEach((svg) => {
        if (svg) svg.style.transform = `rotate(${angle}deg)`;
      });

      applyCardGroup(desktopCardRefs.current, clamped);
      applyCardGroup(tabletCardRefs.current, clamped);
      applyCardGroup(mobileCardRefs.current, clamped);

      const nearest = Math.round(clamped);
      if (nearest !== nearestRef.current) {
        nearestRef.current = nearest;
        setNearestIndex(nearest);
      }
    },
    [applyCardGroup]
  );

  // Continuous 60fps scroll tracking across Mobile, Tablet, Laptop & TV
  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    let lastScrollY = window.scrollY;

    const updateOnScroll = () => {
      rafId = 0;

      if (lockedPosRef.current !== null && Math.abs(window.scrollY - lastScrollY) > 4) {
        lockedPosRef.current = null;
        setIsClickTransition(false);
      }
      lastScrollY = window.scrollY;

      if (lockedPosRef.current !== null) return;

      const rect = container.getBoundingClientRect();
      const scrollRange = rect.height - window.innerHeight;
      if (scrollRange <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollRange));
      applyVisualPosition(progress * 3);
    };

    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateOnScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    applyVisualPosition(0);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, applyVisualPosition]);

  const handleSelectProduct = (idx: number) => {
    lockedPosRef.current = idx;
    setIsClickTransition(true);
    applyVisualPosition(idx);
  };

  return (
    <section
      ref={containerRef}
      id="our-products"
      className={`relative bg-bone text-ink ${
        reducedMotion ? 'py-20' : 'h-[260vh] sm:h-[280vh] lg:h-[360vh]'
      }`}
    >
      <div className="sticky top-0 min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-0">
        {/* Subtle Architectural Grid */}
        <div className="pointer-events-none -z-10 absolute inset-0 bg-[linear-gradient(to_right,rgba(11,11,12,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,11,12,0.04)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_70%,transparent_100%)]" />

        <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 sm:gap-7 lg:gap-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-mono text-[11px] sm:text-sm uppercase tracking-[0.18em] text-coral font-semibold mb-1.5 sm:mb-2">
              04 // Proprietary Platforms
            </p>
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-black tracking-tight text-ink leading-none">
              Our Products
            </h2>
            <p className="hidden sm:block text-ink-secondary mt-2.5 text-sm sm:text-base">
              Engineered enterprise platforms built for complex operational workflows.
            </p>
          </div>

          {/* MOBILE (< 640px): Compact Rotary Dial + Tight 4-Card Stack */}
          <div className="w-full flex flex-col items-center gap-4 sm:hidden">
            <RotaryDial
              svgRef={mobileDialRef}
              sizeClass="w-36 h-36"
              hubSizeClass="w-16 h-16"
              logoClass="w-11"
              nearestIndex={nearestIndex}
              smoothTransition={isClickTransition}
              onSelect={handleSelectProduct}
              compact
            />

            <div className="w-full flex flex-col gap-2.5">
              {internalProducts.map((product, idx) => (
                <DialCard
                  key={product.id}
                  refCallback={(el) => {
                    mobileCardRefs.current[idx] = el;
                  }}
                  index={idx}
                  product={product}
                  isNearest={nearestIndex === idx}
                  smoothTransition={isClickTransition}
                  onSelect={() => handleSelectProduct(idx)}
                  compact
                />
              ))}
            </div>
          </div>

          {/* TABLET (640px-1023px): Compact Rotary Dial + Clockwise 2x2 Grid */}
          <div className="hidden sm:flex lg:hidden w-full flex-col items-center gap-6">
            <RotaryDial
              svgRef={tabletDialRef}
              sizeClass="w-48 h-48"
              hubSizeClass="w-24 h-24"
              logoClass="w-16"
              nearestIndex={nearestIndex}
              smoothTransition={isClickTransition}
              onSelect={handleSelectProduct}
              compact
            />

            {/* Clockwise 2x2 order: Top-Left 01, Top-Right 02, Bottom-Left 04, Bottom-Right 03 */}
            <div className="w-full grid grid-cols-2 gap-4">
              {[0, 1, 3, 2].map((idx) => (
                <DialCard
                  key={internalProducts[idx].id}
                  refCallback={(el) => {
                    tabletCardRefs.current[idx] = el;
                  }}
                  index={idx}
                  product={internalProducts[idx]}
                  isNearest={nearestIndex === idx}
                  smoothTransition={isClickTransition}
                  onSelect={() => handleSelectProduct(idx)}
                />
              ))}
            </div>
          </div>

          {/* LAPTOP & TV (>= 1024px): Clockwise Symmetrical 3-Col Rotary Dial */}
          <div className="hidden lg:flex w-full flex-row items-center justify-between gap-10 xl:gap-14">
            {/* Left Side: 01 (top-left) and 04 (bottom-left) */}
            <div className="w-[37%] flex flex-col gap-8">
              <DialCard
                refCallback={(el) => {
                  desktopCardRefs.current[0] = el;
                }}
                index={0}
                product={internalProducts[0]}
                isNearest={nearestIndex === 0}
                alignRight={true}
                smoothTransition={isClickTransition}
                onSelect={() => handleSelectProduct(0)}
              />
              <DialCard
                refCallback={(el) => {
                  desktopCardRefs.current[3] = el;
                }}
                index={3}
                product={internalProducts[3]}
                isNearest={nearestIndex === 3}
                alignRight={true}
                smoothTransition={isClickTransition}
                onSelect={() => handleSelectProduct(3)}
              />
            </div>

            {/* Center Precision Rotary Dial */}
            <RotaryDial
              svgRef={desktopDialRef}
              sizeClass="w-72 h-72 xl:w-80 xl:h-80"
              hubSizeClass="w-36 h-36 xl:w-40 xl:h-40"
              logoClass="w-24 xl:w-28"
              nearestIndex={nearestIndex}
              smoothTransition={isClickTransition}
              onSelect={handleSelectProduct}
            />

            {/* Right Side: 02 (top-right) and 03 (bottom-right) */}
            <div className="w-[37%] flex flex-col gap-8">
              <DialCard
                refCallback={(el) => {
                  desktopCardRefs.current[1] = el;
                }}
                index={1}
                product={internalProducts[1]}
                isNearest={nearestIndex === 1}
                alignRight={false}
                smoothTransition={isClickTransition}
                onSelect={() => handleSelectProduct(1)}
              />
              <DialCard
                refCallback={(el) => {
                  desktopCardRefs.current[2] = el;
                }}
                index={2}
                product={internalProducts[2]}
                isNearest={nearestIndex === 2}
                alignRight={false}
                smoothTransition={isClickTransition}
                onSelect={() => handleSelectProduct(2)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RotaryDial({
  svgRef,
  sizeClass,
  hubSizeClass,
  logoClass,
  nearestIndex,
  smoothTransition,
  onSelect,
  compact = false,
}: {
  svgRef: React.RefObject<SVGSVGElement>;
  sizeClass: string;
  hubSizeClass: string;
  logoClass: string;
  nearestIndex: number;
  smoothTransition: boolean;
  onSelect: (idx: number) => void;
  compact?: boolean;
}) {
  return (
    <div className={`${sizeClass} relative flex items-center justify-center flex-none select-none`}>
      <svg
        ref={svgRef}
        viewBox="0 0 240 240"
        className={`absolute inset-0 w-full h-full ${
          smoothTransition ? 'transition-transform duration-500 ease-out' : ''
        }`}
        aria-hidden="true"
      >
        <circle
          cx="120"
          cy="120"
          r="110"
          fill="none"
          stroke="rgba(11, 11, 12, 0.12)"
          strokeWidth="1"
        />
        <circle
          cx="120"
          cy="120"
          r="90"
          fill="none"
          stroke="rgba(11, 11, 12, 0.14)"
          strokeWidth="1"
        />
        {DIAL_TICKS.map((tick, idx) => (
          <line
            key={idx}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.isMajor ? 'rgba(11, 11, 12, 0.38)' : 'rgba(11, 11, 12, 0.18)'}
            strokeWidth={tick.isMajor ? '1.75' : '1'}
            strokeLinecap="round"
          />
        ))}
        <path
          d="M 179.9 27.7 A 110 110 0 0 1 212.3 60.1"
          fill="none"
          stroke="#FF6B45"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <polygon points="204.9,35.1 184.9,42.6 197.4,55.1" fill="#FF6B45" />
      </svg>

      {!compact &&
        [
          { idx: 0, pos: 'top-3 left-3', label: 'Select Product 01' },
          { idx: 1, pos: 'top-3 right-3', label: 'Select Product 02' },
          { idx: 2, pos: 'bottom-3 right-3', label: 'Select Product 03' },
          { idx: 3, pos: 'bottom-3 left-3', label: 'Select Product 04' },
        ].map((q) => (
          <button
            key={q.idx}
            type="button"
            onClick={() => onSelect(q.idx)}
            aria-label={q.label}
            className={`absolute ${q.pos} w-7 h-7 rounded-full border text-[10px] font-mono font-bold transition-all z-20 flex items-center justify-center ${
              nearestIndex === q.idx
                ? 'bg-coral border-coral text-ink scale-110 shadow-sm'
                : 'bg-bone-elevated border-ink/20 text-ink-muted hover:border-coral hover:text-coral'
            }`}
          >
            0{q.idx + 1}
          </button>
        ))}

      <button
        type="button"
        onClick={() => onSelect((nearestIndex + 1) % internalProducts.length)}
        className={`relative z-10 ${hubSizeClass} rounded-full bg-bone-elevated border border-ink/15 shadow-[0_14px_36px_rgba(11,11,12,0.08)] flex items-center justify-center hover:scale-[1.03] transition-transform duration-200 cursor-pointer`}
        aria-label="Cycle through Zyrodev products"
      >
        <Image
          src="/logo.svg"
          alt="Zyrodev"
          width={96}
          height={55}
          className={`${logoClass} h-auto object-contain`}
        />
      </button>
    </div>
  );
}

function DialCard({
  refCallback,
  index,
  product,
  isNearest,
  alignRight = false,
  smoothTransition,
  onSelect,
  compact = false,
}: {
  refCallback: (el: HTMLButtonElement | null) => void;
  index: number;
  product: (typeof internalProducts)[number];
  isNearest: boolean;
  alignRight?: boolean;
  smoothTransition: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  const num = String(index + 1).padStart(2, '0');

  return (
    <button
      ref={refCallback}
      type="button"
      onClick={onSelect}
      className={`w-full ${
        compact ? 'p-3.5 rounded-xl' : 'p-5 lg:p-6 rounded-2xl'
      } border-2 bg-bone-elevated flex flex-col text-left cursor-pointer ${
        alignRight ? 'lg:text-right' : 'lg:text-left'
      } ${smoothTransition ? 'transition-all duration-500 ease-out' : ''}`}
    >
      <div
        className={`flex items-center justify-between gap-2 ${
          compact ? 'mb-1' : 'mb-2.5'
        } w-full ${alignRight ? 'lg:flex-row-reverse' : ''}`}
      >
        <span
          className={`font-mono ${
            compact ? 'text-[10px]' : 'text-xs'
          } font-bold tracking-widest uppercase transition-colors duration-200 ${
            isNearest ? 'text-coral' : 'text-ink-muted'
          }`}
        >
          {isNearest ? `ACTIVE · ${num}` : num}
        </span>
        {product.techStack && (
          <span className="font-mono text-[10px] text-ink-muted truncate">
            {product.techStack.split(' | ')[0]}
          </span>
        )}
      </div>

      <h3
        className={`${
          compact ? 'text-sm font-bold mb-0.5' : 'text-lg lg:text-xl font-bold mb-2'
        } tracking-tight text-ink`}
      >
        {product.title}
      </h3>

      <p
        className={`${
          compact ? 'text-[11px] line-clamp-2' : 'text-xs lg:text-sm'
        } text-ink-secondary leading-relaxed`}
      >
        {product.brief || product.description}
      </p>
    </button>
  );
}

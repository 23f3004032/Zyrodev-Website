'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Pulse {
  x: number;
  y: number;
  gridX: number;
  gridY: number;
  dirX: number;
  dirY: number;
  speed: number;
  length: number;
  history: { x: number; y: number }[];
  opacity: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  opacity: number;
}

function getGridConfig(width: number) {
  if (width < 640) return { gridSize: 72, pulseCount: 6, maxConnDist: 140 };
  if (width < 1024) return { gridSize: 64, pulseCount: 10, maxConnDist: 160 };
  if (width >= 1536) return { gridSize: 80, pulseCount: 20, maxConnDist: 210 };
  return { gridSize: 60, pulseCount: 16, maxConnDist: 180 };
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Interaction refs (kept outside React state for 60fps rendering)
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const pulsesRef = useRef<Pulse[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const lastTouchTimeRef = useRef(0);
  const lastRippleTimeRef = useRef(0);
  const touchEndTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let gridSize = 60;
    let maxConnDist = 180;
    let cols = Math.ceil(width / gridSize) + 1;
    let rows = Math.ceil(height / gridSize) + 1;

    const spawnPulses = (count: number, c: number, r: number, step: number): Pulse[] => {
      const list: Pulse[] = [];
      for (let i = 0; i < count; i++) {
        const gridX = Math.floor(Math.random() * c);
        const gridY = Math.floor(Math.random() * r);
        const dirIsHoriz = Math.random() > 0.5;
        const dirX = dirIsHoriz ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const dirY = !dirIsHoriz ? (Math.random() > 0.5 ? 1 : -1) : 0;
        list.push({
          gridX,
          gridY,
          x: gridX * step,
          y: gridY * step,
          dirX,
          dirY,
          speed: 1.0 + Math.random() * 1.4,
          length: 8 + Math.floor(Math.random() * 10),
          history: [],
          opacity: 0.4 + Math.random() * 0.45,
        });
      }
      return list;
    };

    const drawBaseGrid = () => {
      ctx.fillStyle = '#ECE8DF';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(11, 11, 12, 0.07)';
      ctx.lineWidth = 1;

      for (let col = 0; col < cols; col++) {
        ctx.beginPath();
        ctx.moveTo(col * gridSize, 0);
        ctx.lineTo(col * gridSize, height);
        ctx.stroke();
      }

      for (let row = 0; row < rows; row++) {
        ctx.beginPath();
        ctx.moveTo(0, row * gridSize);
        ctx.lineTo(width, row * gridSize);
        ctx.stroke();
      }
    };

    const resizeCanvas = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const config = getGridConfig(width);
      gridSize = config.gridSize;
      maxConnDist = config.maxConnDist;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / gridSize) + 1;
      rows = Math.ceil(height / gridSize) + 1;
      pulsesRef.current = spawnPulses(config.pulseCount, cols, rows, gridSize);

      if (prefersReducedMotion) {
        drawBaseGrid();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('resize', resizeCanvas);
      };
    }

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: clientX - rect.left,
        y: clientY - rect.top,
        active: true,
      };
    };

    const triggerRipple = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const rx = clientX - rect.left;
      const ry = clientY - rect.top;

      ripplesRef.current.push({
        x: rx,
        y: ry,
        radius: 0,
        maxRadius: Math.max(width, height) * 0.6,
        speed: 6.5,
        opacity: 1.0,
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (Date.now() - lastTouchTimeRef.current < 1000) return;
      updatePointer(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (Date.now() - lastTouchTimeRef.current < 1000) return;
      triggerRipple(e.clientX, e.clientY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      const now = Date.now();
      lastTouchTimeRef.current = now;
      if (touchEndTimeoutRef.current) {
        clearTimeout(touchEndTimeoutRef.current);
        touchEndTimeoutRef.current = null;
      }

      if (e.touches.length > 0) {
        const touch = e.touches[0];
        updatePointer(touch.clientX, touch.clientY);
        if (now - lastRippleTimeRef.current > 220) {
          triggerRipple(touch.clientX, touch.clientY);
          lastRippleTimeRef.current = now;
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      lastTouchTimeRef.current = Date.now();
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        updatePointer(touch.clientX, touch.clientY);
      }
    };

    const handleTouchEnd = () => {
      if (touchEndTimeoutRef.current) clearTimeout(touchEndTimeoutRef.current);
      touchEndTimeoutRef.current = setTimeout(() => {
        pointerRef.current = { x: -1000, y: -1000, active: false };
      }, 500);
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    canvas.addEventListener('mousedown', handleMouseDown, { passive: true });
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });

    const animate = () => {
      if (!isInView || !isTabVisible) {
        animationFrameId = 0;
        return;
      }

      // 1. Warm Bone background + architectural grid
      drawBaseGrid();

      // Orbit pointer gently when idle so star-nodes stay alive on load & mobile
      let currentPointerX = pointerRef.current.x;
      let currentPointerY = pointerRef.current.y;
      const isPointerActive = pointerRef.current.active;

      if (!isPointerActive) {
        const time = Date.now() * 0.00055;
        currentPointerX = width / 2 + Math.cos(time) * (width * 0.22);
        currentPointerY = height / 2 + Math.sin(time * 0.85) * (height * 0.18);
      }

      // 2. Subtle warm coral ambient aura around pointer
      const glowGrad = ctx.createRadialGradient(
        currentPointerX,
        currentPointerY,
        0,
        currentPointerX,
        currentPointerY,
        isPointerActive ? 260 : 180
      );
      glowGrad.addColorStop(0, isPointerActive ? 'rgba(255, 107, 69, 0.12)' : 'rgba(255, 107, 69, 0.06)');
      glowGrad.addColorStop(1, 'rgba(236, 232, 223, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // 3. Autonomous Coral Data Pulses traveling along grid lines
      const pulses = pulsesRef.current;
      pulses.forEach((pulse) => {
        pulse.x += pulse.dirX * pulse.speed;
        pulse.y += pulse.dirY * pulse.speed;

        pulse.history.push({ x: pulse.x, y: pulse.y });
        if (pulse.history.length > pulse.length) {
          pulse.history.shift();
        }

        const trail = pulse.history;
        for (let j = 1; j < trail.length; j++) {
          const pt1 = trail[j - 1];
          const pt2 = trail[j];
          const alpha = (j / trail.length) * pulse.opacity;

          ctx.strokeStyle = `rgba(255, 107, 69, ${alpha * 0.85})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(pt1.x, pt1.y);
          ctx.lineTo(pt2.x, pt2.y);
          ctx.stroke();
        }

        const targetX = (pulse.gridX + pulse.dirX) * gridSize;
        const targetY = (pulse.gridY + pulse.dirY) * gridSize;
        const distToTarget = Math.hypot(targetX - pulse.x, targetY - pulse.y);

        if (distToTarget <= pulse.speed) {
          pulse.x = targetX;
          pulse.y = targetY;
          pulse.gridX += pulse.dirX;
          pulse.gridY += pulse.dirY;

          const possibleDirs: { dx: number; dy: number }[] = [];
          if (pulse.gridX < cols - 1 && !(pulse.dirX === -1 && pulse.dirY === 0)) possibleDirs.push({ dx: 1, dy: 0 });
          if (pulse.gridX > 0 && !(pulse.dirX === 1 && pulse.dirY === 0)) possibleDirs.push({ dx: -1, dy: 0 });
          if (pulse.gridY < rows - 1 && !(pulse.dirX === 0 && pulse.dirY === -1)) possibleDirs.push({ dx: 0, dy: 1 });
          if (pulse.gridY > 0 && !(pulse.dirX === 0 && pulse.dirY === 1)) possibleDirs.push({ dx: 0, dy: -1 });

          if (possibleDirs.length === 0) {
            pulse.gridX = Math.floor(Math.random() * cols);
            pulse.gridY = Math.floor(Math.random() * rows);
            pulse.x = pulse.gridX * gridSize;
            pulse.y = pulse.gridY * gridSize;
            pulse.dirX = Math.random() > 0.5 ? 1 : -1;
            pulse.dirY = 0;
            pulse.history = [];
          } else {
            const straightDir = possibleDirs.find((d) => d.dx === pulse.dirX && d.dy === pulse.dirY);
            if (!(straightDir && Math.random() < 0.75)) {
              const turn = possibleDirs[Math.floor(Math.random() * possibleDirs.length)];
              pulse.dirX = turn.dx;
              pulse.dirY = turn.dy;
            }
          }
        }
      });

      // 4. Expanding Coral Kinetic Wave Ripples
      ripplesRef.current = ripplesRef.current.filter((ripple) => {
        ripple.radius += ripple.speed;
        ripple.opacity = 1.0 - ripple.radius / ripple.maxRadius;
        if (ripple.opacity <= 0) return false;

        ctx.strokeStyle = `rgba(255, 107, 69, ${ripple.opacity * 0.45})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 107, 69, ${ripple.opacity * 0.14})`;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();

        return true;
      });

      // 5. Coral Star-Nodes & Connective Web around Pointer + Ripple Intersections
      const rippleWaveWidth = 35;

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const ix = col * gridSize;
          const iy = row * gridSize;

          const pdist = Math.hypot(currentPointerX - ix, currentPointerY - iy);

          if (pdist < maxConnDist) {
            const intensity = (1.0 - pdist / maxConnDist) * (isPointerActive ? 1.0 : 0.5);

            ctx.fillStyle = `rgba(255, 107, 69, ${intensity * 0.92})`;
            ctx.beginPath();
            ctx.arc(ix, iy, 2.5 + intensity * 2.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(255, 107, 69, ${intensity * 0.24})`;
            ctx.beginPath();
            ctx.arc(ix, iy, 7 + intensity * 6, 0, Math.PI * 2);
            ctx.fill();

            if (isPointerActive) {
              ctx.strokeStyle = `rgba(255, 107, 69, ${intensity * 0.36})`;
              ctx.lineWidth = 0.8 + intensity * 0.8;
              ctx.beginPath();
              ctx.moveTo(ix, iy);
              ctx.lineTo(currentPointerX, currentPointerY);
              ctx.stroke();
            }
          }

          ripplesRef.current.forEach((ripple) => {
            const rdist = Math.hypot(ix - ripple.x, iy - ripple.y);
            const distToWave = Math.abs(rdist - ripple.radius);

            if (distToWave < rippleWaveWidth) {
              const waveIntensity = (1.0 - distToWave / rippleWaveWidth) * ripple.opacity;

              ctx.fillStyle = `rgba(255, 107, 69, ${waveIntensity * 0.95})`;
              ctx.beginPath();
              ctx.arc(ix, iy, 4 + waveIntensity * 2.5, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = `rgba(255, 107, 69, ${waveIntensity * 0.28})`;
              ctx.beginPath();
              ctx.arc(ix, iy, 9 + waveIntensity * 6, 0, Math.PI * 2);
              ctx.fill();
            }
          });
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!animationFrameId && isInView && isTabVisible) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (touchEndTimeoutRef.current) clearTimeout(touchEndTimeoutRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full bg-bone overflow-hidden"
    >
      {/* Interactive HTML5 Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 block"
      />

      {/* Seamless Bottom Fade into Stats Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 sm:h-44 bg-gradient-to-b from-transparent to-bone z-[1]"
      />

      {/* Hero Content Overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-6xl mx-auto select-none pointer-events-none">
        {/* Single-Line Display Headline (mathematically centered excluding arrow) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: 'easeOut' }}
          className="relative inline-block max-w-full"
        >
          <h1 className="whitespace-nowrap text-[clamp(2.75rem,14vw,8.2rem)] 2xl:text-[9rem] font-black tracking-tight text-ink leading-none">
            ZYRODEV
          </h1>

          {/* Geometric North-East Arrow Motif positioned outside word flow */}
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="absolute left-full top-0 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 ml-1 sm:ml-2.5 -mt-1.5 sm:-mt-2 pointer-events-none"
            fill="none"
          >
            <path
              d="M10 38L36 12M36 12H16M36 12V32"
              stroke="#0B0B0C"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="12" r="3.5" fill="#FF6B45" />
            <circle cx="36" cy="32" r="3.5" fill="#FF6B45" />
          </svg>
        </motion.div>

        {/* Option A: Unboxed Swiss Editorial Motto Below Headline with Coral Dots */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4, ease: 'easeOut' }}
          className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 font-mono text-[11px] sm:text-xs md:text-sm tracking-[0.22em] text-ink-secondary uppercase"
        >
          <span>Develop</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-coral" />
          <span>Automate</span>
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-coral" />
          <span>Captivate</span>
        </motion.p>
      </div>

      {/* Scroll Indicator Capsule */}
      <motion.div
        className="absolute bottom-7 sm:bottom-9 left-0 right-0 z-20 flex justify-center select-none pointer-events-none"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.7 }}
      >
        <div className="flex flex-col items-center">
          <span className="text-[10px] sm:text-xs font-mono text-ink-secondary mb-2.5 tracking-[0.2em] uppercase">
            Scroll to explore
          </span>
          <motion.div
            className="w-6 h-10 border-2 border-ink/40 bg-bone-elevated/70 rounded-full flex justify-center p-1"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div
              className="w-1.5 h-3 bg-coral rounded-full"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

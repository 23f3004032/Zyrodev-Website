'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { getPosterUrl } from '../../lib/utils';

interface LazyVideoProps {
  src: string;
  poster?: string;
  alt: string;
  className?: string;
  sizes?: string;
  active?: boolean;
  loop?: boolean;
  onEnded?: () => void;
}

export default function LazyVideo({
  src,
  poster,
  alt,
  className = 'w-full h-full object-cover',
  sizes = '(max-width: 768px) 100vw, 60vw',
  active = true,
  loop = true,
  onEnded,
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const resolvedPoster = poster || getPosterUrl(src);

  useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  // Pre-warm when within 260px of viewport, and track active visibility for play/pause
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMountVideo(true);
        }
      },
      { rootMargin: '260px' }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.05 }
    );

    loadObserver.observe(el);
    playObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  // Control playback strictly by visibility + active state
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldMountVideo) return;

    if (active && isInViewport) {
      video.play().catch(() => {
        // Autoplay may be blocked by browser power-saving mode; poster remains visible
      });
    } else {
      video.pause();
    }
  }, [active, isInViewport, shouldMountVideo, src]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-black">
      {resolvedPoster && (
        <Image
          src={resolvedPoster}
          alt={alt}
          fill
          quality={95}
          sizes={sizes}
          className={`${className} transition-opacity duration-200 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}
        />
      )}

      {shouldMountVideo && active && src && (
        <video
          ref={videoRef}
          key={src}
          src={src}
          poster={resolvedPoster}
          className={`relative z-10 ${className} transition-opacity duration-200 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          autoPlay
          loop={loop}
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setIsLoaded(true)}
          onEnded={onEnded}
        />
      )}
    </div>
  );
}

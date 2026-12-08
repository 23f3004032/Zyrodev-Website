import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPosterUrl(videoUrl?: string): string | undefined {
  if (!videoUrl || !videoUrl.startsWith('/videos/')) return undefined;
  return videoUrl.replace(/^\/videos\//, '/posters/').replace(/\.mp4$/i, '.webp');
}
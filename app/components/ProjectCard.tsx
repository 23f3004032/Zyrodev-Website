'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Project } from '../lib/types';
import { getPosterUrl } from '../lib/utils';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const poster = project.image || getPosterUrl(project.videoUrl);

  return (
    <motion.button
      type="button"
      layoutId={project.id}
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="w-full text-left relative group cursor-pointer overflow-hidden rounded-2xl bg-bone-elevated border border-bone-border hover:border-coral/60 hover:shadow-[0_16px_40px_rgba(255,107,69,0.14)] transition-all duration-300 flex flex-col"
    >
      {/* Static Poster Thumbnail (Zero Simultaneous Video Decoders) */}
      <div className="relative w-full aspect-[21/10] bg-ink overflow-hidden">
        {poster ? (
          <Image
            src={poster}
            alt={project.title}
            fill
            quality={90}
            sizes="(max-width: 768px) 92vw, 420px"
            className="object-contain bg-ink transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-ink to-ink-card" />
        )}

        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-coral text-ink text-[10px] font-mono font-bold rounded-full uppercase tracking-wider">
            {project.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <span className="text-coral font-mono text-[11px] font-semibold uppercase tracking-wider">
            {project.category}
          </span>
          <h3 className="text-xl font-bold text-ink mt-1 mb-2 group-hover:text-coral transition-colors">
            {project.title}
          </h3>
          {project.description && (
            <p className="text-ink-secondary text-sm line-clamp-3 leading-relaxed">
              {project.description}
            </p>
          )}
        </div>

        <div className="flex items-center text-ink font-semibold text-xs font-mono group-hover:text-coral transition-colors">
          <span>View Project</span>
          <span className="ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </div>
      </div>
    </motion.button>
  );
}

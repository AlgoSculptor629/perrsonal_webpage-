'use client';

import { Project } from '@/types';
import { Github, ExternalLink, ArrowRight, CheckCircle2, Clock, Sparkles, Layers } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isCompleted = project.status === 'completed';
  const isInProgress = project.status === 'in_progress';
  const isPlanned = project.status === 'planned';

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between group border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden">
      {/* Top Ambient Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-cyan-500/10 to-transparent rounded-full blur-2xl pointer-events-none group-hover:from-cyan-500/20 transition-all" />

      <div>
        {/* Header Badges: Category & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
            {project.category}
          </span>

          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Completed
            </span>
          )}

          {isInProgress && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full animate-pulse">
              <Clock className="w-3 h-3" />
              IN PROGRESS
            </span>
          )}

          {isPlanned && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Active Research
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-zinc-400 mb-4 leading-relaxed line-clamp-3">
          {project.short_description}
        </p>

        {/* Verified Metrics Badge (if available) */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-4 p-2.5 rounded-lg bg-cyan-500/5 border border-cyan-500/20 text-[11px] font-mono text-cyan-300 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="truncate">{project.metrics[0]}</span>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[10px] font-mono text-zinc-500 px-1 py-0.5">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Card Action CTAs */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] mt-auto">
        <button
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-0.5 transition-all"
        >
          <span>Case Study & Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-colors"
              title="View Repository"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-lg transition-colors"
              title="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

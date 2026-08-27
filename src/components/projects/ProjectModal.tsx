'use client';

import { useEffect } from 'react';
import { Project } from '@/types';
import { X, Github, ExternalLink, Cpu, CheckCircle2, AlertCircle, Clock, Workflow, ArrowRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isCompleted = project.status === 'completed';
  const isInProgress = project.status === 'in_progress';
  const isPlanned = project.status === 'planned';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-white/[0.12] p-6 sm:p-8 shadow-2xl custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-400 hover:text-white border border-white/[0.08] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Status & Category */}
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            {project.category}
          </span>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Completed & Verified
            </span>
          )}

          {isInProgress && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 animate-pulse">
              <Clock className="w-3.5 h-3.5" />
              Active Development (IN PROGRESS)
            </span>
          )}

          {isPlanned && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
              <AlertCircle className="w-3.5 h-3.5" />
              System Architecture & Research Phase
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
          {project.title}
        </h2>

        {/* Short & Full Description */}
        <p className="text-sm sm:text-base text-zinc-300 mb-6 leading-relaxed">
          {project.full_description || project.short_description}
        </p>

        {/* Verified Metrics (if any) */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-2">
              Verified Engineering Metrics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{metric}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Pipeline (if present) */}
        {project.architecture && (
          <div className="mb-6 p-4 rounded-xl bg-purple-950/20 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Workflow className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-purple-300 font-semibold">
                System Architecture Flow
              </h4>
            </div>
            <p className="text-xs font-mono text-zinc-300 bg-black/40 p-3 rounded-lg border border-white/[0.05] overflow-x-auto">
              {project.architecture}
            </p>
          </div>
        )}

        {/* Problem vs Solution Case Study */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-red-950/10 border border-red-500/20">
            <h4 className="text-xs font-mono uppercase tracking-wider text-red-400 font-semibold mb-2">
              The Engineering Problem
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/10 border border-emerald-500/20">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-2">
              The Implemented Solution
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Key Features & Capabilities
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Engineering Decisions */}
        {project.engineering_decisions && project.engineering_decisions.length > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Architectural & Engineering Decisions
            </h4>
            <ul className="space-y-2">
              {project.engineering_decisions.map((dec, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                  <Cpu className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-2.5">
            Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-3">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-zinc-200 text-xs font-mono hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}

            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demonstration</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
}

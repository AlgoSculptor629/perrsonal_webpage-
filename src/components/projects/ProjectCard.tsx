'use client';

import { motion } from 'framer-motion';
import { Project } from '@/types';
import { Github, ExternalLink, ArrowRight, CheckCircle2, Clock, Sparkles, Activity, FileCode } from 'lucide-react';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isCompleted = project.status === 'completed';
  const isInProgress = project.status === 'in_progress';
  const isPlanned = project.status === 'planned';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group border border-white/[0.08] hover:border-cyan-500/40 bg-[#090C14]/90 transition-all duration-300 relative overflow-hidden shadow-lg hover:shadow-cyan-950/30"
    >
      {/* Top Ambient Glow on Hover */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-radial from-cyan-500/10 to-transparent rounded-full blur-2xl pointer-events-none group-hover:from-cyan-500/25 transition-all" />

      <div>
        {/* Header Badges: Category & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            {project.category}
          </span>

          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Shipped
            </span>
          )}

          {isInProgress && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              <Clock className="w-3 h-3 animate-pulse" />
              Active System
            </span>
          )}

          {isPlanned && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Research
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        {/* Problem → Solution 1-Liner */}
        <div className="mb-4 space-y-1.5 text-xs sm:text-[13px] bg-black/40 p-3 rounded-xl border border-white/[0.04]">
          {project.problem && (
            <p className="text-zinc-400">
              <strong className="text-red-400 font-mono">Problem:</strong> {project.problem}
            </p>
          )}
          {project.solution && (
            <p className="text-zinc-300">
              <strong className="text-emerald-400 font-mono">Solution:</strong> {project.solution}
            </p>
          )}
        </div>

        {/* Quantified Metric Badge */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mb-4 p-2.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="font-semibold">{project.metrics[0]}</span>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-md"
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
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06] mt-auto">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-mono font-semibold text-cyan-300 hover:text-white transition-all"
          >
            <span>Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <Link
            href={`/projects/${project.slug}`}
            className="p-1.5 text-zinc-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-colors"
            title="Dedicated Deep-Dive Page"
          >
            <FileCode className="w-4 h-4 text-purple-400" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg transition-colors inline-flex items-center gap-1 text-xs font-mono"
              title="View Repository"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px]">Code</span>
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-lg transition-colors inline-flex items-center gap-1 text-xs font-mono"
              title="Live Deployment"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px]">Live</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Project } from '@/types';
import { getProjectBySlug } from '@/lib/data-service';
import { ArrowLeft, Github, ExternalLink, Cpu, CheckCircle2, Clock, Sparkles, Workflow, Terminal } from 'lucide-react';
import Link from 'next/link';

export default function ProjectCaseStudyPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        const data = await getProjectBySlug(slug);
        setProject(data);
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050608]">
        <div className="w-8 h-8 border-2 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#050608] px-4 text-center">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Case Study Not Found</h1>
        <p className="text-xs font-mono text-zinc-400 mb-6">The requested project does not exist or has not been published yet.</p>
        <Link
          href="/#work"
          className="px-5 py-2.5 rounded-xl bg-cyan-500 text-zinc-950 font-mono text-xs font-bold"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#050608] text-[#EDEDED] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio Projects</span>
        </Link>

        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/[0.08]">
          {/* Header Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="text-xs font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full">
              Status: {project.status.toUpperCase()}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 mb-8 leading-relaxed">
            {project.full_description || project.short_description}
          </p>

          {/* Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mb-8 p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3">
                Verified Engineering Metrics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture */}
          {project.architecture && (
            <div className="mb-8 p-5 rounded-2xl bg-purple-950/20 border border-purple-500/30">
              <div className="flex items-center gap-2 mb-3">
                <Workflow className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">
                  System Architecture Pipeline
                </h3>
              </div>
              <p className="text-xs font-mono text-zinc-200 bg-black/40 p-4 rounded-xl border border-white/[0.05]">
                {project.architecture}
              </p>
            </div>
          )}

          {/* Problem / Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-5 rounded-2xl bg-red-950/10 border border-red-500/20">
              <h3 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold mb-2">
                Problem Statement
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/10 border border-emerald-500/20">
              <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
                Engineering Solution
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-bold mb-3">
              Technologies Utilized
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/[0.08]">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-white"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Deployment</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}

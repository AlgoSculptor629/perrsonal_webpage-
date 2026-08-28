'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Project, CaseStudyDeepDive } from '@/types';
import { getProjectBySlug, getCaseStudyBySlug } from '@/lib/data-service';
import {
  ArrowLeft, Github, ExternalLink, CheckCircle2, Clock, Sparkles,
  Workflow, AlertCircle, Lightbulb, ArrowRightLeft, BarChart3, Activity
} from 'lucide-react';
import Link from 'next/link';

export default function ProjectCaseStudyPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [project, setProject] = useState<Project | null>(null);
  const [caseStudy, setCaseStudy] = useState<CaseStudyDeepDive | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        const [projData, csData] = await Promise.all([
          getProjectBySlug(slug),
          getCaseStudyBySlug(slug),
        ]);
        setProject(projData);
        setCaseStudy(csData);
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
        <p className="text-xs font-mono text-zinc-400 mb-6">This project has not been published yet.</p>
        <Link href="/#work" className="px-5 py-2.5 rounded-xl bg-cyan-500 text-zinc-950 font-mono text-xs font-bold">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const isCompleted = project.status === 'completed';
  const isInProgress = project.status === 'in_progress';

  return (
    <main className="min-h-screen bg-[#050608] text-[#EDEDED] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Back Link */}
        <Link href="/#work" className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 mb-10 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio Projects
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
              {project.category}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" /> Shipped
              </span>
            )}
            {isInProgress && (
              <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 animate-pulse" /> Active System
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-3">
            {caseStudy?.title || project.title}
          </h1>
          <p className="text-base text-zinc-400 leading-relaxed max-w-2xl">
            {caseStudy?.subtitle || project.full_description || project.short_description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(caseStudy?.technologies || project.technologies).map((t, i) => (
            <span key={i} className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>

        {/* Case Study Full Content (if available) */}
        {caseStudy ? (
          <div className="space-y-8">

            {/* Metrics Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-cyan-300">Verified Engineering Metrics</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {caseStudy.metrics.map((m, i) => (
                  <div key={i} className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-center">
                    <div className="text-2xl font-display font-extrabold text-cyan-300 mb-1">{m.value}</div>
                    <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider mb-1">{m.label}</div>
                    <div className="text-[11px] font-mono text-zinc-400 leading-tight">{m.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Problem Statement */}
            <div className="p-6 rounded-2xl bg-red-950/10 border border-red-500/20">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-red-300">Problem Statement & Constraints</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">{caseStudy.problem}</p>
              <ul className="space-y-2">
                {caseStudy.problemConstraints.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-mono text-zinc-400">
                    <span className="text-red-400 font-bold mt-0.5">›</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Approach */}
            <div className="p-6 rounded-2xl bg-purple-950/10 border border-purple-500/20">
              <div className="flex items-center gap-2 mb-3">
                <Workflow className="w-4 h-4 text-purple-400" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-purple-300">Architecture & Approach</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">{caseStudy.approach}</p>
              <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.06] text-xs font-mono text-cyan-200/80 overflow-x-auto">
                <pre className="whitespace-pre-wrap leading-relaxed">{caseStudy.architectureDiagram}</pre>
              </div>
            </div>

            {/* Tradeoffs */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ArrowRightLeft className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-amber-300">Engineering Tradeoffs & Decisions</h2>
              </div>
              <div className="space-y-3">
                {caseStudy.tradeoffs.map((t, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#070A12] border border-white/[0.08]">
                    <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-3">{t.decision}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300">
                        <span className="text-emerald-400 font-bold block text-[10px] uppercase mb-1">✓ Chosen Approach</span>
                        {t.chosen}
                      </div>
                      <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20 text-xs font-mono text-zinc-400 opacity-70">
                        <span className="text-red-400 font-bold block text-[10px] uppercase mb-1">✗ Rejected Alternative</span>
                        {t.alternative}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{t.rationale}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Post-Mortem */}
            <div className="p-6 rounded-2xl bg-emerald-950/10 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-emerald-400" />
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-emerald-300">Engineering Maturity: What I'd Do Differently</h2>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">{caseStudy.postMortem}</p>
            </div>

          </div>
        ) : (
          /* Fallback: Original project detail view */
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/[0.08] space-y-6">
            {project.metrics && project.metrics.length > 0 && (
              <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30">
                <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Verified Engineering Metrics
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {m}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.architecture && (
              <div className="p-5 rounded-2xl bg-purple-950/20 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-3">
                  <Workflow className="w-4 h-4 text-purple-400" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-purple-300 font-bold">System Architecture</h3>
                </div>
                <p className="text-xs font-mono text-zinc-200 bg-black/40 p-4 rounded-xl border border-white/[0.05]">{project.architecture}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-red-950/10 border border-red-500/20">
                <h3 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold mb-2">Problem Statement</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.problem}</p>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-950/10 border border-emerald-500/20">
                <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">Engineering Solution</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.solution}</p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Links */}
        <div className="flex flex-wrap items-center gap-4 pt-10 mt-8 border-t border-white/[0.08]">
          {(caseStudy?.githubUrl || project.github_url) && (
            <a
              href={caseStudy?.githubUrl || project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-white transition-all"
            >
              <Github className="w-4 h-4" />
              GitHub Repository
            </a>
          )}
          {(caseStudy?.liveUrl || project.demo_url) && (
            <a
              href={caseStudy?.liveUrl || project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Live Deployment
            </a>
          )}
        </div>

      </div>
    </main>
  );
}

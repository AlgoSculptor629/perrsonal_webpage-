'use client';

import { motion } from 'framer-motion';
import { CaseStudyDeepDive } from '@/types';
import {
  FlaskConical, AlertCircle, Workflow, ArrowRightLeft,
  BarChart3, Lightbulb, Github, ExternalLink, ChevronDown, ChevronUp
} from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

interface CaseStudySectionProps {
  caseStudies: CaseStudyDeepDive[];
}

function MetricCard({ label, value, description }: { label: string; value: string; description: string }) {
  return (
    <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-center">
      <div className="text-2xl sm:text-3xl font-display font-extrabold text-cyan-300 mb-1">{value}</div>
      <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider mb-1">{label}</div>
      <div className="text-[11px] font-mono text-zinc-400 leading-tight">{description}</div>
    </div>
  );
}

function TradeoffRow({ decision, chosen, alternative, rationale }: {
  decision: string; chosen: string; alternative: string; rationale: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-[#070A12] border border-white/[0.08] space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">{decision}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300">
          <span className="text-emerald-400 font-bold block text-[10px] uppercase mb-0.5">✓ Chosen</span>
          {chosen}
        </div>
        <div className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/20 text-xs font-mono text-zinc-400 line-through opacity-70">
          <span className="text-red-400 font-bold block text-[10px] uppercase mb-0.5 no-underline" style={{ textDecoration: 'none' }}>✗ Rejected</span>
          <span className="no-underline" style={{ textDecoration: 'none' }}>{alternative}</span>
        </div>
      </div>
      <p className="text-xs text-zinc-400 leading-relaxed">{rationale}</p>
    </div>
  );
}

function CaseStudyCard({ cs, isExpanded, onToggle }: {
  cs: CaseStudyDeepDive;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/[0.1] bg-[#08090E]/90 shadow-2xl overflow-hidden"
    >
      {/* Card Header */}
      <div className="p-6 sm:p-8 border-b border-white/[0.08]">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FlaskConical className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                Deep-Dive Architecture Case Study
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl font-display font-extrabold text-white mb-2">
              {cs.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">{cs.subtitle}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {cs.technologies.map((t, i) => (
            <span key={i} className="text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
              {t}
            </span>
          ))}
        </div>

        {/* Quick Metrics Preview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {cs.metrics.map((m, i) => (
            <MetricCard key={i} label={m.label} value={m.value} description={m.description} />
          ))}
        </div>

        {/* Expand Toggle */}
        <button
          onClick={onToggle}
          className="flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors mt-2"
        >
          <span>{isExpanded ? 'Collapse Technical Deep-Dive' : 'Expand Full Architecture Breakdown'}</span>
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Deep-Dive Content */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.35 }}
          className="p-6 sm:p-8 space-y-8"
        >
          {/* Problem Statement */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-red-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-red-300">Problem Statement</h4>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed mb-3">{cs.problem}</p>
            <div className="space-y-1.5">
              {cs.problemConstraints.map((c, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-zinc-400 font-mono">
                  <span className="text-red-400 font-bold mt-0.5">›</span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Approach */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Workflow className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-300">Architecture Approach</h4>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed mb-3">{cs.approach}</p>
            <div className="p-3.5 rounded-xl bg-black/60 border border-white/[0.06] text-xs font-mono text-zinc-300 overflow-x-auto">
              <pre className="whitespace-pre-wrap leading-relaxed text-cyan-200/80">{cs.architectureDiagram}</pre>
            </div>
          </div>

          {/* Tradeoffs */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ArrowRightLeft className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">Engineering Tradeoffs & Decisions</h4>
            </div>
            <div className="space-y-3">
              {cs.tradeoffs.map((t, i) => (
                <TradeoffRow key={i} {...t} />
              ))}
            </div>
          </div>

          {/* Post-Mortem / Maturity Signal */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">What I'd Do Differently (Engineering Maturity)</h4>
            </div>
            <div className="p-5 rounded-2xl bg-emerald-950/10 border border-emerald-500/20">
              <p className="text-sm text-zinc-300 leading-relaxed">{cs.postMortem}</p>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.06]">
            {cs.githubUrl && (
              <a
                href={cs.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-xs font-mono text-white transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub Repository
              </a>
            )}
            <Link
              href={`/projects/${cs.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-mono text-cyan-300 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Full Case Study Page
            </Link>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export function CaseStudySection({ caseStudies }: CaseStudySectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(caseStudies[0]?.id ?? null);

  return (
    <section id="case-study" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Technical Depth Showcase
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-4">
            Engineering Case Studies
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            System architecture breakdowns covering problem constraints, tradeoff matrices, quantified metrics, and engineering post-mortems.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-6">
          {caseStudies.map((cs) => (
            <CaseStudyCard
              key={cs.id}
              cs={cs}
              isExpanded={expandedId === cs.id}
              onToggle={() => setExpandedId(expandedId === cs.id ? null : cs.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

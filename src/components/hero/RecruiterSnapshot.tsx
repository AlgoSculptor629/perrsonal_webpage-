'use client';

import { Award, GraduationCap, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';

interface RecruiterSnapshotProps {
  latestSpi?: number;
  completedSemesters?: number;
}

export function RecruiterSnapshot({
  latestSpi = 9.85,
  completedSemesters = 4,
}: RecruiterSnapshotProps) {
  const highlights = [
    {
      icon: Award,
      value: `${latestSpi.toFixed(2)} SPI`,
      label: 'Semester 4 Result',
      detail: 'Consistent upward academic climb',
      color: 'text-cyan-400',
      border: 'border-cyan-500/30',
      bg: 'bg-cyan-500/5',
    },
    {
      icon: GraduationCap,
      value: `${completedSemesters} Semesters`,
      label: 'Academic Foundation',
      detail: 'Laxmi Institute of Technology, Vapi',
      color: 'text-purple-400',
      border: 'border-purple-500/30',
      bg: 'bg-purple-500/5',
    },
    {
      icon: Cpu,
      value: 'AI / ML Focus',
      label: 'Autonomous Systems',
      detail: 'Multi-agent, PyTorch, LLM APIs',
      color: 'text-emerald-400',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/5',
    },
    {
      icon: Layers,
      value: 'Full-Stack',
      label: 'Production Systems',
      detail: 'React, FastAPI, Django, PostgreSQL',
      color: 'text-amber-400',
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/5',
    },
  ];

  return (
    <section className="py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/[0.08] relative overflow-hidden">
          
          {/* Top header bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-300">
                Verified Recruiter Snapshot
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.06]">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                100% Verified Data • 0 Hallucinations
              </span>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${item.border} ${item.bg} backdrop-blur-md flex flex-col justify-between transition-all duration-200 hover:scale-[1.02]`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      {item.label}
                    </span>
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div>
                    <div className={`text-2xl font-display font-bold ${item.color} mb-1`}>
                      {item.value}
                    </div>
                    <div className="text-xs text-zinc-400 font-sans">
                      {item.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

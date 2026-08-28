'use client';

import { motion } from 'framer-motion';
import { TIERED_SKILL_GROUPS } from '@/lib/seed-data';
import { Layers, ShieldCheck, Zap, Sparkles, Terminal, Code2, Database, Cpu } from 'lucide-react';

export function SkillsMatrix() {
  return (
    <div id="skills" className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/[0.08] mb-16 bg-[#080B12]/90 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Depth Over Breadth
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white">
            Tiered Engineering Stack
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-mono">
          Visual pyramid of daily production tools, specialized agent frameworks, and systems infrastructure.
        </p>
      </div>

      {/* Tiered Pyramid Display */}
      <div className="space-y-6 mb-10">
        {TIERED_SKILL_GROUPS.map((group, tierIdx) => {
          const isTier1 = tierIdx === 0;
          const isTier2 = tierIdx === 1;
          const isTier3 = tierIdx === 2;

          return (
            <div
              key={group.tier}
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                isTier1
                  ? 'bg-cyan-950/20 border-cyan-500/40 shadow-lg shadow-cyan-950/20'
                  : isTier2
                  ? 'bg-purple-950/20 border-purple-500/30 shadow-lg shadow-purple-950/10'
                  : 'bg-white/[0.02] border-white/[0.08]'
              }`}
            >
              {/* Tier Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                      isTier1
                        ? 'bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-400/30'
                        : isTier2
                        ? 'bg-purple-400 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-300 border border-white/[0.1]'
                    }`}
                  >
                    {group.tier}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
                    {group.tagline}
                  </span>
                </div>

                <span className="text-[11px] font-mono text-zinc-500">
                  {isTier1 ? 'Daily Production' : isTier2 ? 'Backend & Data Infra' : 'Systems & Deployment'}
                </span>
              </div>

              {/* Skills Grid for this Tier */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {group.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/[0.06] hover:border-cyan-400/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-mono font-bold text-white">
                        {skill.name}
                      </span>
                      {isTier1 && <Zap className="w-3.5 h-3.5 text-cyan-400" />}
                    </div>
                    {skill.specialization && (
                      <p className="text-[11px] font-mono text-zinc-400 leading-tight">
                        {skill.specialization}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Technical Philosophy Callout Box */}
      <div className="p-6 rounded-2xl bg-[#06080E] border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
          <Terminal className="w-5 h-5" />
        </div>
        <div className="text-xs sm:text-[13px] font-mono text-zinc-300 leading-relaxed">
          <strong className="text-cyan-300 font-semibold block mb-1">
            Architecture Philosophy in Action:
          </strong>
          &ldquo;I default to <span className="text-white font-bold">FastAPI + PostgreSQL</span> for real-time telemetry not because it&apos;s trendy, but because serializable ACID transactions eliminate dispatch race conditions while Python&apos;s AsyncIO handles concurrent WebSocket streams without thread starvation.&rdquo;
        </div>
      </div>
    </div>
  );
}

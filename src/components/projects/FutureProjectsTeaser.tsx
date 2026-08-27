'use client';

import { Sparkles, Terminal, Activity, ArrowUpRight } from 'lucide-react';

export function FutureProjectsTeaser() {
  return (
    <div className="relative mt-8 rounded-2xl overflow-hidden glass-panel border border-cyan-500/20 p-6 sm:p-8">
      {/* Background Neural Lines */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-cyan-900/10 to-blue-900/10 pointer-events-none" />
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 mb-3">
            <Activity className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
            <span>Continuous Innovation Pipeline</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-2">
            More projects are coming.
          </h3>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            More experiments, systems, and AI projects are currently in the works. Stay tuned.
          </p>
        </div>

        {/* Live Build Ticker */}
        <div className="flex flex-col gap-2 w-full md:w-auto bg-black/40 border border-white/[0.08] p-3.5 rounded-xl text-xs font-mono">
          <div className="flex items-center gap-2 text-zinc-400">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Active Sandbox State:</span>
          </div>
          <div className="flex items-center gap-2 text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Multi-Agent Dispatcher & LLM RAG pipelines in testing</span>
          </div>
        </div>
      </div>
    </div>
  );
}

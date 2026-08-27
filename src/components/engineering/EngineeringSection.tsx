'use client';

import { Cpu, Server, ShieldCheck, Terminal, Layers, GitBranch, Sparkles } from 'lucide-react';
import { ArchitectureFlow } from './ArchitectureFlow';

export function EngineeringSection() {
  const engineeringPillars = [
    {
      icon: Cpu,
      title: "Modular Agent Contracts",
      description: "Designing decentralized autonomous agents with isolated failure domains, strict schemas, and graceful fallback paths.",
      tag: "Multi-Agent AI"
    },
    {
      icon: Server,
      title: "Asynchronous REST & Task Queues",
      description: "Decoupling computationally heavy algorithms (timetable generation, LLM reasoning) from UI threads for snappy sub-second responsiveness.",
      tag: "Full-Stack Scale"
    },
    {
      icon: GitBranch,
      title: "Deterministic AI Prompt Pipelines",
      description: "Structuring LLM outputs via strict JSON schemas and verification layers to prevent hallucination in real-world products.",
      tag: "AI Reliability"
    },
    {
      icon: ShieldCheck,
      title: "Clean Relational Normalization",
      description: "ACID-compliant relational design in PostgreSQL with Row Level Security (RLS) enforcing secure tenant separation.",
      tag: "Data Integrity"
    }
  ];

  return (
    <section id="engineering" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-purple-400">
              Technical Principles & Design
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            How I Build Software
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Engineering real systems requires more than stitching libraries together. It demands intentional architecture, clean failure handling, and dependable performance.
          </p>
        </div>

        {/* Interactive Architecture Flow Diagram */}
        <div className="mb-12">
          <ArchitectureFlow />
        </div>

        {/* 4 Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {engineeringPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-purple-500/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">
                      {pillar.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-display font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Profile } from '@/types';
import { Terminal, Award, Cpu, ArrowUpRight, Compass, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface AboutSectionProps {
  profile: Profile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Engineering Narrative
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-4">
            Solving real problems with production rigor.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Differentiating through measured latency, autonomous agent contracts, and academic excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main 4-Paragraph Narrative */}
          <div className="lg:col-span-7 space-y-6 text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
            
            {/* Paragraph 1: Origin Story */}
            <div className="p-6 rounded-2xl bg-[#090C14] border border-white/[0.08] shadow-lg">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                01. Origin & Catalyst
              </h3>
              <p>
                I don&apos;t build AI systems for class assignments—I build them because uncoordinated, high-latency workflows cost real time and lives. Seeing how emergency dispatch systems failed due to 15-minute manual coordination bottlenecks sparked my obsession with event-driven architectures and multi-agent coordination. I started writing low-level C and Python to understand computing from the memory bus to the API gateway.
              </p>
            </div>

            {/* Paragraph 2: Engineering Philosophy */}
            <div className="p-6 rounded-2xl bg-[#090C14] border border-white/[0.08] shadow-lg">
              <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                02. Architecture Philosophy
              </h3>
              <p>
                My approach to building software is grounded in <strong className="text-white">mechanical sympathy and explicit tradeoffs</strong>. I avoid monolithic LLM wrappers; instead, I design deterministic fast-paths (AST parsers for &lt;15ms OS routines) and isolate non-deterministic LLM reasoning into sandboxed agent boundaries. Whether choosing PostgreSQL with spatial indexing over NoSQL for strict ACID guarantees, or WebSockets over polling to drop payload overhead by 78%, I prioritize measurable reliability over buzzwords.
              </p>
            </div>

            {/* Paragraph 3: Current Focus & Academic Trajectory */}
            <div className="p-6 rounded-2xl bg-[#090C14] border border-white/[0.08] shadow-lg">
              <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                03. Semester 6 Trajectory & Milestone
              </h3>
              <p>
                Currently in Semester 6 of Computer Science & Engineering, holding an academic peak of <strong className="text-white font-semibold">9.85 SPI</strong> (Top of Department). Over the past 4 semesters, I have designed and shipped 4 complete system architectures—from the <em className="text-cyan-300 not-italic font-medium">AEGIS</em> emergency coordination engine to the <em className="text-purple-300 not-italic font-medium">Jarvis</em> autonomous multi-agent desktop runtime. For Semester 7 and beyond, I am deepening my focus on distributed GPU inference pipelines and high-throughput vector indexing.
              </p>
            </div>

            {/* Paragraph 4: Hiring Signal */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 to-purple-950/30 border border-cyan-500/30 shadow-lg">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                04. Hiring Signal & What I&apos;m Looking For
              </h3>
              <p className="text-zinc-200">
                I am actively targeting <strong className="text-white">Summer 2025/2026 AI/ML Engineering</strong> and <strong className="text-white">Full-Stack Software Engineering Internships</strong> with high-autonomy teams. Open to remote positions globally as well as relocation to tech hubs. I thrive where systems require microsecond optimizations, robust agent protocols, and high-concurrency event handling.
              </p>
            </div>

          </div>

          {/* Right Column: Key Metrics & Credibility Grid */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Metric Card 1 */}
            <div className="p-5 rounded-2xl bg-[#0B0E17] border border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase block mb-1">Academic Peak</span>
                <span className="text-3xl font-display font-black text-white">9.85 <span className="text-sm font-mono text-cyan-400 font-normal">SPI (Sem 4)</span></span>
                <span className="text-xs text-zinc-400 block mt-0.5">Ranked Top of Department</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Award className="w-6 h-6" />
              </div>
            </div>

            {/* Metric Card 2 */}
            <div className="p-5 rounded-2xl bg-[#0B0E17] border border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase block mb-1">Production Architectures</span>
                <span className="text-3xl font-display font-black text-white">4 <span className="text-sm font-mono text-purple-400 font-normal">Shipped Systems</span></span>
                <span className="text-xs text-zinc-400 block mt-0.5">AEGIS, Jarvis, Study Sculptor, Smart Store</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Cpu className="w-6 h-6" />
              </div>
            </div>

            {/* Metric Card 3 */}
            <div className="p-5 rounded-2xl bg-[#0B0E17] border border-white/[0.08] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-mono text-zinc-500 uppercase block mb-1">Third-Party Validation</span>
                <span className="text-2xl font-display font-black text-white">NPTEL <span className="text-sm font-mono text-emerald-400 font-normal">Elite</span></span>
                <span className="text-xs text-zinc-400 block mt-0.5">IIT Madras (DBMS) & IIT Kharagpur (C++ OOP)</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

            {/* Core Tech Differentiator Box */}
            <div className="p-6 rounded-2xl bg-[#0D111D] border border-cyan-500/20">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold mb-3">
                Why I Choose Tools (Philosophy in Action)
              </h4>
              <ul className="space-y-2.5 text-xs text-zinc-300 font-mono">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">»</span>
                  <span><strong>FastAPI + Pydantic:</strong> Strict contract enforcement at runtime without ORM bloat.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">»</span>
                  <span><strong>PostgreSQL + Spatial:</strong> Serializable transactions prevent critical race conditions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">»</span>
                  <span><strong>Isolated Sub-Agents:</strong> Fault domain isolation ensures 0% whole-system crash rate.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

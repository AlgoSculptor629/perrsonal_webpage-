'use client';

import { Profile } from '@/types';
import { User, Code2, Sparkles, Target, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  profile: Profile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Profile & Technical Identity
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            About Aryan Kushwaha
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Bio Card */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] flex flex-col justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-4">
                Engineering intelligent systems with full-stack execution.
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                <p>
                  I am a Computer Science & Engineering undergraduate at <strong className="text-white">Laxmi Institute of Technology, Vapi</strong> (graduating May 2028), holding a top-tier <strong className="text-cyan-300">9.85 Sem 4 SPI</strong>.
                </p>
                <p>
                  My engineering focus centers on bridging machine learning with scalable full-stack software. Rather than treating AI models in isolation, I architect real-world applications—from <strong className="text-white">AI Study Sculptor</strong> (which reduced planning friction by 80% with automated LLM interviews) to <strong className="text-white">Jarvis</strong> (a voice-controlled desktop assistant driven by a 5-agent multi-agent pipeline).
                </p>
                <p>
                  I write clean, modular code across Python, PyTorch, FastAPI, React.js, and relational SQL databases, prioritizing deterministic prompts, isolated system failure boundaries, and responsive interfaces.
                </p>
              </div>
            </div>

            {/* Target Roles Box */}
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold block mb-3">
                Target Internship Roles
              </span>
              <div className="flex flex-wrap gap-2">
                {profile.target_roles.map((role, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{role}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics & Pillars Card */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            <div className="glass-card p-6 rounded-2xl border border-cyan-500/20">
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase mb-1">
                Academic Excellence
              </div>
              <div className="text-3xl font-display font-bold text-white mb-2">
                9.85 SPI
              </div>
              <p className="text-xs text-zinc-400">
                Laxmi Institute of Technology, Vapi. Maintained an accelerating upward progression across all 4 completed semesters.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-purple-500/20">
              <div className="text-xs font-mono text-purple-400 font-bold uppercase mb-1">
                AI & Systems Focus
              </div>
              <div className="text-xl font-display font-bold text-white mb-2">
                Multi-Agent & Full-Stack
              </div>
              <p className="text-xs text-zinc-400">
                Specialized in multi-agent orchestration, LLM prompt engineering, FastAPI microservices, and React.js web apps.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-emerald-500/20">
              <div className="text-xs font-mono text-emerald-400 font-bold uppercase mb-1">
                Availability
              </div>
              <div className="text-base font-display font-bold text-emerald-300 mb-1">
                Open for Summer Internships
              </div>
              <p className="text-xs text-zinc-400">
                Ready to contribute immediate value to engineering teams shipping AI and full-stack software.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

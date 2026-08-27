'use client';

import { useState } from 'react';
import { ArrowRight, Cpu, Bot, Database, Globe, Laptop, Terminal, Workflow, Sparkles, CheckCircle2 } from 'lucide-react';

export function ArchitectureFlow() {
  const [activeTab, setActiveTab] = useState<'study-sculptor' | 'jarvis'>('study-sculptor');

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
      {/* Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold block mb-1">
            System Blueprints
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
            End-to-End Architectural Pipelines
          </h3>
        </div>

        <div className="flex items-center gap-2 bg-black/40 p-1 rounded-xl border border-white/[0.08]">
          <button
            onClick={() => setActiveTab('study-sculptor')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'study-sculptor'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            AI Study Sculptor Pipeline
          </button>
          <button
            onClick={() => setActiveTab('jarvis')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
              activeTab === 'jarvis'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Jarvis Multi-Agent Architecture
          </button>
        </div>
      </div>

      {/* Tab 1: AI Study Sculptor Pipeline */}
      {activeTab === 'study-sculptor' && (
        <div className="space-y-6 animate-fade-in">
          <p className="text-xs sm:text-sm text-zinc-300 max-w-3xl">
            Syllabus-aware orchestration engine showing data ingestion, heuristic timetable generation, and LLM evaluation loops:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {/* Step 1 */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-cyan-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-cyan-400">01 / CLIENT</span>
                <Laptop className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-white mb-1">React.js UI</h4>
                <p className="text-[11px] text-zinc-400">Syllabus PDF input, timetable view & progress tracking</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-cyan-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-cyan-400">02 / GATEWAY</span>
                <Globe className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-white mb-1">RESTful API</h4>
                <p className="text-[11px] text-zinc-400">Asynchronous request validation & job scheduling</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/40 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-cyan-300">03 / CORE</span>
                <Cpu className="w-4 h-4 text-cyan-300" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-cyan-200 mb-1">Python Scheduler</h4>
                <p className="text-[11px] text-zinc-300">Heuristic timetable allocation & difficulty weighting</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-purple-300">04 / AI LAYER</span>
                <Sparkles className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-purple-200 mb-1">LLM & YouTube API</h4>
                <p className="text-[11px] text-zinc-300">Mock interview questions, grading & targeted lectures</p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-emerald-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono text-emerald-400">05 / PERSISTENCE</span>
                <Database className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-white mb-1">Schedule Store</h4>
                <p className="text-[11px] text-zinc-400">Dynamic state persistence & sub-second updates</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Jarvis Multi-Agent Flow */}
      {activeTab === 'jarvis' && (
        <div className="space-y-6 animate-fade-in">
          <p className="text-xs sm:text-sm text-zinc-300 max-w-3xl">
            Decentralized multi-agent architecture with a master dispatcher routing natural-language instructions to specialized autonomous sub-agents:
          </p>

          {/* Jarvis Pipeline Diagram */}
          <div className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
              <div className="px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.1] text-zinc-200">
                Voice Input (SpeechRecognition)
              </div>
              <ArrowRight className="w-4 h-4 text-purple-400" />
              <div className="px-3 py-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-300 font-bold">
                Multi-Agent Dispatcher Core
              </div>
              <ArrowRight className="w-4 h-4 text-purple-400" />
              <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                Sub-Agent Task Execution
              </div>
            </div>

            {/* 5 Specialized Sub-Agents */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-2">
              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-center">
                <Bot className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                <div className="text-xs font-mono font-bold text-white">WebAgent</div>
                <div className="text-[10px] text-zinc-400">Automated search & scraping</div>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-center">
                <Terminal className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                <div className="text-xs font-mono font-bold text-white">SystemAgent</div>
                <div className="text-[10px] text-zinc-400">Local OS & file automation</div>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-center">
                <Workflow className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <div className="text-xs font-mono font-bold text-white">TimeAgent</div>
                <div className="text-[10px] text-zinc-400">Scheduling & alarms</div>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-center">
                <Database className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                <div className="text-xs font-mono font-bold text-white">KnowledgeAgent</div>
                <div className="text-[10px] text-zinc-400">Domain Q&A retrieval</div>
              </div>

              <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-center">
                <Sparkles className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <div className="text-xs font-mono font-bold text-white">AIAgent</div>
                <div className="text-[10px] text-zinc-400">LLM reasoning & synthesis</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

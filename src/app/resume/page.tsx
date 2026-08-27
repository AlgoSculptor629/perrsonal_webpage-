'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, ExternalLink, FileText, CheckCircle2, ShieldCheck, Mail, Phone } from 'lucide-react';
import { Profile } from '@/types';
import { getProfile } from '@/lib/data-service';

export default function ResumePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    getProfile().then(setProfile);
  }, []);

  return (
    <main className="min-h-screen bg-[#050608] text-[#EDEDED] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation back */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </Link>

          {profile?.resume_url && profile.resume_url.startsWith('/uploads/') ? (
            <a
              href={profile.resume_url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-cyan-500/20"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Uploaded Resume</span>
            </a>
          ) : (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save / Print PDF</span>
            </button>
          )}
        </div>

        {/* Resume Sheet */}
        <div className="glass-panel p-6 sm:p-12 rounded-3xl border border-white/[0.1] shadow-2xl">
          
          {/* Resume Header */}
          <div className="border-b border-white/[0.08] pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  {profile?.name || "Aryan Kushwaha"}
                </h1>
                <p className="text-xs sm:text-sm font-mono text-cyan-400 mt-1 font-semibold">
                  {profile?.positioning || "CSE Student × AI/ML × Full-Stack Developer"}
                </p>
              </div>

              <div className="text-xs font-mono text-zinc-400 space-y-1 sm:text-right">
                <div>{profile?.location || "Vapi, Gujarat, India"}</div>
                <div>{profile?.email || "svgaryankushwaha9737@gmail.com"}</div>
                <div>{profile?.phone || "+91 90540 31862"}</div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold mb-3">
              Education
            </h2>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="font-bold text-white text-sm">
                  {profile?.degree || "B.E. Computer Science & Engineering"}
                </span>
                <span className="text-xs font-mono text-zinc-400">Expected May 2028</span>
              </div>
              <div className="text-xs font-mono text-cyan-300 mb-2">
                {profile?.college || "Laxmi Institute of Technology, Vapi"}
              </div>
              <div className="text-xs text-zinc-300 font-mono">
                Academic Performance: Sem 1: 8.59 | Sem 2: 8.65 | Sem 3: 9.50 | <strong className="text-cyan-400">Sem 4: 9.85 SPI</strong>
              </div>
            </div>
          </div>

          {/* Core Technical Projects */}
          <div className="mb-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-3">
              Key Engineering Projects
            </h2>

            <div className="space-y-4">
              {/* Project 1 */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white text-sm">AI Study Sculptor</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Completed</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-400 mb-2">
                  Python, React.js, RESTful APIs, YouTube Data API, LLM Integration
                </div>
                <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside font-sans">
                  <li>Engineered syllabus-aware timetable generation platform, reducing study planning time by 80% for 50+ users.</li>
                  <li>Built dynamic schedule recalculation engine adapting to daily student study completion rates.</li>
                  <li>Integrated YouTube Data API for targeted concept videos and LLM-powered mock exam grading.</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white text-sm">Smart Store Navigator</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Completed</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-400 mb-2">
                  React.js, Recharts, REST APIs, AI Product Discovery
                </div>
                <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside font-sans">
                  <li>Developed full-stack supermarket navigation app with real-time aisle routing and product search.</li>
                  <li>Implemented analytical telemetry cockpit with Recharts tracking store footfall and traffic density.</li>
                </ul>
              </div>

              {/* Project 3 */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="font-bold text-white text-sm">Jarvis — AI Desktop Assistant</span>
                  <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">IN PROGRESS</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-400 mb-2">
                  Python, Multi-Agent Architecture, Speech Recognition, LLM APIs
                </div>
                <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside font-sans">
                  <li>Architecting voice-driven desktop automation powered by 5 autonomous sub-agents: WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, and AIAgent.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold mb-3">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
              <div><strong className="text-white">Languages:</strong> Python, Java, C, SQL</div>
              <div><strong className="text-white">Frontend:</strong> React.js, HTML5, CSS3, JavaScript/TypeScript</div>
              <div><strong className="text-white">Backend:</strong> FastAPI, Django, REST APIs</div>
              <div><strong className="text-white">AI / ML:</strong> PyTorch, NumPy, Pandas, Gemini API, NLP</div>
              <div><strong className="text-white">Databases:</strong> PostgreSQL, Supabase, MySQL, SQLite</div>
              <div><strong className="text-white">Tools:</strong> Git, GitHub, VS Code, LeetCode</div>
            </div>
          </div>

          {/* Certifications & Leadership */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold mb-3">
              Certifications & Leadership
            </h2>
            <div className="text-xs font-mono text-zinc-300 space-y-1.5">
              <div>• <strong>Programming in C++ with OOP</strong> — NPTEL, IIT Kharagpur (2024)</div>
              <div>• <strong>Database Management Systems</strong> — NPTEL, IIT Madras (2024)</div>
              <div>• <strong>AI/ML Foundations Track</strong> — Infosys Springboard (2024)</div>
              <div>• <strong>NSS Volunteer</strong> — Organized community digital literacy and cyber safety drives (200+ beneficiaries).</div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

'use client';

import { useState } from 'react';
import { Profile } from '@/types';
import { ContactForm } from './ContactForm';
import { Mail, Phone, MapPin, Github, Linkedin, FileText, Copy, Check, Send, Target, Globe, Briefcase, Calendar } from 'lucide-react';

interface ContactSectionProps {
  profile: Profile;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-radial from-cyan-500/8 via-purple-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <Send className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Zero Friction Outreach
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-display font-extrabold text-white mb-4">
            Let&apos;s build something.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            I am actively targeting <strong className="text-white">Summer 2025/2026 AI/ML Engineering</strong> and <strong className="text-white">Full-Stack Software Engineering Internships</strong>. The fastest path to a response is a direct email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Contact Points + Hiring HUD */}
          <div className="lg:col-span-5 flex flex-col gap-4">

            {/* Hiring Signals HUD */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-950/30 to-purple-950/20 border border-cyan-500/30 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 mb-2">
                🎯 Hiring Signal (Summer 2025/2026)
              </h3>
              <div className="flex items-start gap-3 text-xs font-mono text-zinc-300">
                <Target className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Seeking:</strong> AI/ML Intern, Full-Stack AI Dev Intern, SWE Intern</span>
              </div>
              <div className="flex items-start gap-3 text-xs font-mono text-zinc-300">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Open to:</strong> Remote globally + Relocation (India, UAE, US, Europe)</span>
              </div>
              <div className="flex items-start gap-3 text-xs font-mono text-zinc-300">
                <Briefcase className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Ideal role:</strong> Multi-agent systems, ML Ops, or Full-Stack AI engineering</span>
              </div>
              <div className="flex items-start gap-3 text-xs font-mono text-zinc-300">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Available:</strong> Summer 2025 onwards (S6 → S7 → S8 trajectory)</span>
              </div>
            </div>

            {/* Email Card — Primary */}
            <div className="p-5 rounded-2xl glass-card border border-cyan-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block">Primary Contact</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs sm:text-sm font-mono font-medium text-white hover:text-cyan-300 transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(profile.email)}
                className="p-2 rounded-lg bg-white/[0.05] hover:bg-cyan-500/10 text-zinc-400 hover:text-cyan-300 border border-white/[0.08] hover:border-cyan-500/30 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl glass-card border border-white/[0.08] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Base Location</span>
                <span className="text-xs sm:text-sm font-mono font-medium text-white">
                  {profile.location}
                </span>
              </div>
            </div>

            {/* Social & Resume Links */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl glass-card border border-white/[0.08] hover:border-cyan-500/30 flex flex-col items-center justify-center text-center gap-2 transition-all min-h-[44px]"
              >
                <Github className="w-5 h-5 text-zinc-300" />
                <span className="text-[11px] font-mono text-zinc-300">GitHub</span>
              </a>

              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl glass-card border border-white/[0.08] hover:border-cyan-500/30 flex flex-col items-center justify-center text-center gap-2 transition-all min-h-[44px]"
              >
                <Linkedin className="w-5 h-5 text-cyan-400" />
                <span className="text-[11px] font-mono text-zinc-300">LinkedIn</span>
              </a>

              <a
                href={profile.resume_url || '/resume'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl glass-card border border-white/[0.08] hover:border-purple-500/30 flex flex-col items-center justify-center text-center gap-2 transition-all min-h-[44px]"
              >
                <FileText className="w-5 h-5 text-purple-400" />
                <span className="text-[11px] font-mono text-zinc-300">Resume</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
}

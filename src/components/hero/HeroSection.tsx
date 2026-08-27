'use client';

import { ArrowRight, FileText, Github, Linkedin, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { HeroCanvas } from '../3d/HeroCanvas';
import { Profile, SiteSettings } from '@/types';

interface HeroSectionProps {
  profile: Profile;
  settings: SiteSettings;
  onOpenAiAssistant?: () => void;
}

export function HeroSection({ profile, settings, onOpenAiAssistant }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background ambient lighting orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-radial from-cyan-500/10 via-purple-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Left Column: Core Positioning & Headline */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-cyan-500/30 backdrop-blur-md shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono font-medium text-cyan-300">
                {settings.availability_status || "Available for Summer 2025/2026 Internships"}
              </span>
            </div>

            {/* Sub-Header / Discipline */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-purple-400">
                {settings.hero_subtitle || "CSE × AI/ML × FULL-STACK"}
              </span>
              <span className="w-12 h-px bg-purple-500/40" />
            </div>

            {/* Main Name Heading */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white mb-4 leading-[1.08]">
              {settings.hero_title_prefix || "ARYAN KUSHWAHA"}
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-2xl font-light text-zinc-300 mb-6 max-w-2xl leading-relaxed">
              &ldquo;<span className="text-white font-normal">{settings.hero_tagline || "Building intelligent systems and shipping them as real products."}</span>&rdquo;
            </p>

            {/* College & Degree verified badge */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-zinc-400 mb-8">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>{profile.degree || "B.E. Computer Science & Engineering"}</span>
              </div>
              <span className="hidden sm:inline text-zinc-600">•</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                <span>{profile.college || "Laxmi Institute of Technology, Vapi"}</span>
              </div>
              <span className="hidden sm:inline text-zinc-600">•</span>
              <span className="text-cyan-400 font-semibold">Grad: {profile.expected_graduation || "May 2028"}</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-0.5 group"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={profile.resume_url || "/resume"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] hover:border-cyan-400/40 text-zinc-200 font-medium text-sm transition-all duration-200 backdrop-blur-md"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>View Resume</span>
              </a>

              {onOpenAiAssistant && (
                <button
                  onClick={onOpenAiAssistant}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 font-medium text-sm transition-all duration-200 backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>Ask Aryan AI</span>
                </button>
              )}
            </div>

            {/* Subtle Social Links */}
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Find me on:</span>
              <a
                href={profile.github_url || "https://github.com/AlgoSculptor629"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-300 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700">•</span>
              <a
                href={profile.linkedin_url || "https://www.linkedin.com/in/aryan-kushwa-tech/"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-300 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Right Column: 3D Interactive Quantum/Neural Core */}
          <div className="lg:col-span-5 h-[340px] sm:h-[420px] lg:h-[500px] w-full flex items-center justify-center relative">
            <div className="w-full h-full relative">
              <HeroCanvas />
              {/* Overlay prompt badge */}
              <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 pointer-events-none">
                <span className="px-2.5 py-1 rounded-md text-[10px] font-mono text-zinc-400 bg-black/60 backdrop-blur-md border border-white/[0.06]">
                  Three.js • Interactive 3D Mesh
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

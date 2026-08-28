'use client';

import { motion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, Sparkles, Calendar, Mail, CheckCircle2, MapPin, Terminal } from 'lucide-react';
import { HeroTerminalHud } from './HeroTerminalHud';
import { Profile, SiteSettings } from '@/types';

interface HeroSectionProps {
  profile: Profile;
  settings: SiteSettings;
  onOpenAiAssistant?: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
  }
};

export function HeroSection({ profile, settings, onOpenAiAssistant }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Refined ambient gradient background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/10 via-purple-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Core Positioning & FAANG-tier Headline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 xl:col-span-7 flex flex-col items-start text-left"
          >
            
            {/* Live Availability Status Pill */}
            <motion.div variants={itemVariants} className="mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-semibold text-emerald-300">
                  {settings.availability_status || "Available for Summer 2025/2026 Internships • Remote & Relocation"}
                </span>
              </div>
            </motion.div>

            {/* Headline: Name → Position */}
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-5xl xl:text-6xl font-display font-extrabold tracking-tight text-white mb-3 leading-[1.1]"
            >
              Aryan Kushwaha <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                AI Systems × Full-Stack
              </span>
            </motion.h1>

            {/* Discipline Tag */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-4">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
                CSE Undergraduate / Semester 6 (9.85 Peak SPI)
              </span>
              <span className="w-12 h-px bg-cyan-500/40" />
            </motion.div>

            {/* 1-Line Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-xl font-normal text-zinc-300 mb-6 max-w-2xl leading-relaxed"
            >
              Building production-grade AI applications and low-latency systems. 4 shipped architectures targeting FAANG engineering internships.
            </motion.p>

            {/* Academic Credibility Snapshot */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-zinc-400 mb-8">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>9.85 Sem 4 SPI (Top of Batch)</span>
              </div>
              <span className="hidden sm:inline text-zinc-600">•</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                <span>Laxmi Institute of Technology, Vapi</span>
              </div>
              <span className="hidden sm:inline text-zinc-600">•</span>
              <span className="text-cyan-400 font-semibold">Grad: May 2028</span>
            </motion.div>

            {/* CTA Hierarchy: 1. Work, 2. Calendly/Email, 3. Resume */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto">
              {/* Primary CTA */}
              <a
                href="#work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-semibold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transform hover:-translate-y-0.5 group min-h-[44px]"
              >
                <span>View Latest Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Secondary CTA: Calendly / Direct Coffee Chat */}
              <a
                href="mailto:svgaryankushwaha9737@gmail.com?subject=Engineering%20Internship%20Inquiry%20-%20Aryan%20Kushwaha"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.15] hover:border-cyan-400/50 text-white font-medium text-sm transition-all duration-200 backdrop-blur-md min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Email / Coffee Chat</span>
              </a>

              {/* Tertiary CTA: Resume PDF */}
              <a
                href={profile.resume_url || "/resume"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-white/[0.1] hover:border-purple-400/40 text-zinc-300 hover:text-white font-medium text-sm transition-all duration-200 min-h-[44px]"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span>Resume (PDF)</span>
              </a>
            </motion.div>

            {/* Quick Links & Verification */}
            <motion.div variants={itemVariants} className="flex items-center gap-5 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Verified links:</span>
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
              {onOpenAiAssistant && (
                <>
                  <span className="text-zinc-700">•</span>
                  <button
                    onClick={onOpenAiAssistant}
                    className="flex items-center gap-1.5 text-purple-300 hover:text-purple-200 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Ask AI</span>
                  </button>
                </>
              )}
            </motion.div>

          </motion.div>

          {/* Right Column: High-Performance Interactive Terminal HUD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-5 w-full flex items-center justify-center"
          >
            <HeroTerminalHud />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { Terminal, Github, Linkedin, Mail, Heart, ShieldCheck, Lock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          
          {/* Logo & Bio */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-600/30 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                ARYAN KUSHWAHA
              </div>
              <p className="text-xs text-zinc-500 font-mono">
                CSE Student • AI/ML & Full-Stack Developer • 9.85 SPI
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 text-zinc-400">
            <a
              href="https://github.com/AlgoSculptor629"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aryan-kushwa-tech/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:svgaryankushwaha9737@gmail.com"
              className="hover:text-purple-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Attribution & Admin Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Verified Portfolio • All stats & projects authenticated</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-zinc-500 hover:text-cyan-400 transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin CMS</span>
            </Link>
            <span>•</span>
            <span>© {new Date().getFullYear()} Aryan Kushwaha</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

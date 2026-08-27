'use client';

import Link from 'next/link';
import { Bot, FileText, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string; id: string }[];
  resumeUrl: string;
  onOpenAiAssistant?: () => void;
}

export function MobileNav({
  isOpen,
  onClose,
  navLinks,
  resumeUrl,
  onOpenAiAssistant,
}: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 bg-[#050608]/95 backdrop-blur-2xl md:hidden pt-20 px-6 pb-8 flex flex-col justify-between">
      <div className="flex flex-col gap-3">
        <span className="text-xs uppercase font-mono text-zinc-500 tracking-wider">
          Navigation
        </span>
        {navLinks.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            onClick={onClose}
            className="text-lg font-medium text-zinc-300 hover:text-cyan-400 py-2 border-b border-white/[0.05] transition-colors"
          >
            {link.name}
          </Link>
        ))}

        <button
          onClick={() => {
            onClose();
            if (onOpenAiAssistant) onOpenAiAssistant();
          }}
          className="flex items-center gap-2 text-lg font-medium text-purple-300 py-2 border-b border-white/[0.05] text-left"
        >
          <Bot className="w-5 h-5 text-purple-400" />
          <span>Ask Aryan AI</span>
        </button>
      </div>

      <div className="flex flex-col gap-4 mt-6">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-zinc-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
        >
          <FileText className="w-4 h-4" />
          <span>View Resume</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <div className="flex items-center justify-center gap-6 pt-4 border-t border-white/[0.08] text-zinc-400">
          <a
            href="https://github.com/AlgoSculptor629"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/aryan-kushwa-tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:svgaryankushwaha9737@gmail.com"
            className="hover:text-purple-400 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}

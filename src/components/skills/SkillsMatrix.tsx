'use client';

import { useState } from 'react';
import { Skill } from '@/types';
import { Code2, Sparkles, Terminal, Database, Wrench, Globe, Server } from 'lucide-react';

interface SkillsMatrixProps {
  skills: Skill[];
}

export function SkillsMatrix({ skills }: SkillsMatrixProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Languages', 'AI / ML', 'Backend / APIs', 'Frontend', 'Database', 'Tools & Platforms'];

  const filteredSkills = skills.filter((s) => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Languages':
        return <Code2 className="w-4 h-4 text-cyan-400" />;
      case 'AI / ML':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'Backend / APIs':
        return <Server className="w-4 h-4 text-emerald-400" />;
      case 'Frontend':
        return <Globe className="w-4 h-4 text-blue-400" />;
      case 'Database':
        return <Database className="w-4 h-4 text-amber-400" />;
      default:
        return <Wrench className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] mb-12">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold block mb-1">
            Technical Arsenal
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
            Core Competencies & Stack
          </h3>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 bg-black/40 p-1 rounded-xl border border-white/[0.08]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
              skill.highlight
                ? 'bg-cyan-950/10 border-cyan-500/30 hover:border-cyan-400/60 shadow-sm'
                : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {getCategoryIcon(skill.category)}
              <span className="text-xs sm:text-sm font-mono font-medium text-zinc-200">
                {skill.name}
              </span>
            </div>

            {skill.highlight && (
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" title="Core Focus" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

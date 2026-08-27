'use client';

import { useState } from 'react';
import { Project } from '@/types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { FutureProjectsTeaser } from './FutureProjectsTeaser';
import { FolderGit2, Sparkles, Filter } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'AI & Multi-Agent', value: 'ai' },
    { label: 'Full-Stack & Systems', value: 'fullstack' },
  ];

  const filteredProjects = projects.filter((p) => {
    if (!p.published) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ai') {
      return (
        p.category.toLowerCase().includes('ai') ||
        p.technologies.some((t) => ['python', 'llm', 'multi-agent', 'pytorch'].includes(t.toLowerCase()))
      );
    }
    if (activeFilter === 'fullstack') {
      return (
        p.category.toLowerCase().includes('stack') ||
        p.category.toLowerCase().includes('systems') ||
        p.technologies.some((t) => ['react.js', 'rest', 'recharts', 'sql'].includes(t.toLowerCase()))
      );
    }
    return true;
  });

  return (
    <section id="work" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
                Verified Portfolio Projects
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              Featured Case Studies
            </h2>
          </div>

          {/* Filter Badges */}
          <div className="flex items-center gap-2 glass-panel p-1 rounded-xl border border-white/[0.08] self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeFilter === cat.value
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shadow-sm font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Future Projects Teaser */}
        <FutureProjectsTeaser />

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

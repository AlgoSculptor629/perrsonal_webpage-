'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Project } from '@/types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { FolderGit2, Filter } from 'lucide-react';

interface ProjectsSectionProps {
  projects: Project[];
}

const FILTER_CATEGORIES = [
  { label: 'All Systems', value: 'all' },
  { label: 'AI & Multi-Agent', value: 'ai' },
  { label: 'Full-Stack & Systems', value: 'fullstack' },
];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects = projects.filter((p) => {
    if (!p.published) return false;
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ai') {
      return (
        p.category.toLowerCase().includes('ai') ||
        p.category.toLowerCase().includes('agent') ||
        p.technologies.some((t) =>
          ['python', 'llm', 'multi-agent', 'pytorch', 'langchain'].includes(t.toLowerCase())
        )
      );
    }
    if (activeFilter === 'fullstack') {
      return (
        p.category.toLowerCase().includes('stack') ||
        p.category.toLowerCase().includes('systems') ||
        p.category.toLowerCase().includes('analytics') ||
        p.technologies.some((t) =>
          ['react', 'rest apis', 'recharts', 'sql', 'fastapi'].includes(t.toLowerCase())
        )
      );
    }
    return true;
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="work" className="py-24 relative overflow-hidden">
      {/* Background ambient orb */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FolderGit2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
                4 Production-Shipped Architectures
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
              Featured Projects
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-xl">
              Quantified impact metrics, architectural decisions, and live case studies for every system.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 glass-panel p-1 rounded-xl border border-white/[0.08] self-start md:self-auto shrink-0">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                id={`filter-${cat.value}`}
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

        {/* Projects Grid with Staggered Entrance */}
        <motion.div
          key={activeFilter}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project) => (
            <motion.div key={project.id} variants={cardVariants}>
              <ProjectCard
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="flex items-center justify-center py-20 text-zinc-500 font-mono text-sm">
            No projects in this category yet.
          </div>
        )}

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

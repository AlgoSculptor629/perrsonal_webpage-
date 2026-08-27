'use client';

import { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '@/types';
import { getProjects } from '@/lib/data-service';
import { createClient } from '@/lib/supabase/client';
import { slugify } from '@/lib/utils';
import {
  FolderGit2,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Sparkles,
  Eye,
  EyeOff,
  Save,
  X,
  ExternalLink,
  Github,
} from 'lucide-react';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Form State
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formShortDesc, setFormShortDesc] = useState('');
  const [formFullDesc, setFormFullDesc] = useState('');
  const [formStatus, setFormStatus] = useState<ProjectStatus>('completed');
  const [formCategory, setFormCategory] = useState('');
  const [formTech, setFormTech] = useState('');
  const [formProblem, setFormProblem] = useState('');
  const [formSolution, setFormSolution] = useState('');
  const [formArchitecture, setFormArchitecture] = useState('');
  const [formMetrics, setFormMetrics] = useState('');
  const [formDecisions, setFormDecisions] = useState('');
  const [formGithub, setFormGithub] = useState('');
  const [formDemo, setFormDemo] = useState('');
  const [formPublished, setFormPublished] = useState(true);
  const [formFeatured, setFormFeatured] = useState(true);
  const [formOrder, setFormOrder] = useState(1);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    const data = await getProjects();
    setProjects(data);
    setLoading(false);
  };

  const openNewProjectModal = () => {
    setIsNew(true);
    setFormTitle('');
    setFormSlug('');
    setFormShortDesc('');
    setFormFullDesc('');
    setFormStatus('completed');
    setFormCategory('AI & Full-Stack Application');
    setFormTech('Python, React.js, RESTful APIs');
    setFormProblem('');
    setFormSolution('');
    setFormArchitecture('');
    setFormMetrics('');
    setFormDecisions('');
    setFormGithub('https://github.com/AlgoSculptor629');
    setFormDemo('');
    setFormPublished(true);
    setFormFeatured(true);
    setFormOrder(projects.length + 1);
    setEditingProject({
      id: `proj-${Date.now()}`,
      title: '',
      slug: '',
      short_description: '',
      full_description: '',
      status: 'completed',
      featured: true,
      category: '',
      technologies: [],
      problem: '',
      solution: '',
      features: [],
      order_index: projects.length + 1,
      published: true,
    });
  };

  const openEditModal = (p: Project) => {
    setIsNew(false);
    setEditingProject(p);
    setFormTitle(p.title);
    setFormSlug(p.slug);
    setFormShortDesc(p.short_description);
    setFormFullDesc(p.full_description);
    setFormStatus(p.status);
    setFormCategory(p.category);
    setFormTech(p.technologies.join(', '));
    setFormProblem(p.problem);
    setFormSolution(p.solution);
    setFormArchitecture(p.architecture || '');
    setFormMetrics(p.metrics ? p.metrics.join('\n') : '');
    setFormDecisions(p.engineering_decisions ? p.engineering_decisions.join('\n') : '');
    setFormGithub(p.github_url || '');
    setFormDemo(p.demo_url || '');
    setFormPublished(p.published);
    setFormFeatured(p.featured);
    setFormOrder(p.order_index);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const finalSlug = formSlug.trim() ? slugify(formSlug) : slugify(formTitle);
    const techArray = formTech
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const metricsArray = formMetrics
      .split('\n')
      .map((m) => m.trim())
      .filter(Boolean);
    const decisionsArray = formDecisions
      .split('\n')
      .map((d) => d.trim())
      .filter(Boolean);

    const updatedProject: Project = {
      id: editingProject?.id || `proj-${Date.now()}`,
      title: formTitle.trim(),
      slug: finalSlug,
      short_description: formShortDesc.trim(),
      full_description: formFullDesc.trim() || formShortDesc.trim(),
      status: formStatus,
      featured: formFeatured,
      category: formCategory.trim() || 'Software Engineering',
      technologies: techArray,
      problem: formProblem.trim() || 'Problem statement configured via CMS.',
      solution: formSolution.trim() || 'Implemented solution recorded in CMS.',
      features: metricsArray,
      architecture: formArchitecture.trim(),
      engineering_decisions: decisionsArray,
      metrics: metricsArray,
      github_url: formGithub.trim(),
      demo_url: formDemo.trim(),
      order_index: formOrder,
      published: formPublished,
    };

    // Save to Supabase if connected
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('projects').upsert([updatedProject]);
      } catch (err) {
        console.error('Supabase project upsert error:', err);
      }
    }

    // Update local state
    if (isNew) {
      setProjects((prev) => [...prev, updatedProject]);
    } else {
      setProjects((prev) =>
        prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
      );
    }

    setNotification(`Project "${updatedProject.title}" saved successfully.`);
    setTimeout(() => setNotification(null), 3000);
    setEditingProject(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('projects').delete().eq('id', id);
      } catch (err) {
        console.error('Supabase delete error:', err);
      }
    }

    setProjects((prev) => prev.filter((p) => p.id !== id));
    setNotification('Project removed.');
    setTimeout(() => setNotification(null), 3000);
  };

  const togglePublish = async (project: Project) => {
    const updated = { ...project, published: !project.published };
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase
          .from('projects')
          .update({ published: updated.published })
          .eq('id', updated.id);
      } catch (err) {
        console.error('Supabase toggle publish error:', err);
      }
    }
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Content Management System
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Projects & Case Studies
          </h1>
        </div>

        <button
          onClick={openNewProjectModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Projects Table */}
      <div className="glass-panel rounded-2xl border border-white/[0.08] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-black/40 border-b border-white/[0.08] text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Order</th>
                <th className="py-3.5 px-4">Project Title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Visibility</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4 text-zinc-500">#{p.order_index}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">
                    <div>{p.title}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">/{p.slug}</div>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-300">{p.category}</td>
                  <td className="py-3.5 px-4">
                    {p.status === 'completed' && (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        Completed
                      </span>
                    )}
                    {p.status === 'in_progress' && (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/30">
                        In Progress
                      </span>
                    )}
                    {p.status === 'planned' && (
                      <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/30">
                        Planned
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => togglePublish(p)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors ${
                        p.published
                          ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                          : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                      }`}
                    >
                      {p.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{p.published ? 'Published' : 'Draft'}</span>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 text-zinc-400 hover:text-cyan-300 transition-colors"
                      title="Edit Case Study"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Create Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-white/[0.12] p-6 sm:p-8 shadow-2xl custom-scrollbar">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
              <h2 className="text-xl font-display font-bold text-white">
                {isNew ? 'Create New Project Record' : `Edit: ${editingProject.title}`}
              </h2>
              <button
                onClick={() => setEditingProject(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. AI Study Sculptor"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Slug (URL)</label>
                  <input
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    placeholder="e.g. ai-study-sculptor"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as ProjectStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  >
                    <option value="completed">Completed</option>
                    <option value="in_progress">In Progress</option>
                    <option value="planned">Planned / Research</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    placeholder="e.g. AI & Multi-Agent"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={formOrder}
                    onChange={(e) => setFormOrder(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Technologies (Comma separated)</label>
                <input
                  type="text"
                  value={formTech}
                  onChange={(e) => setFormTech(e.target.value)}
                  placeholder="Python, React.js, RESTful APIs, YouTube Data API, LLM Integration"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                />
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Short Description</label>
                <input
                  type="text"
                  required
                  value={formShortDesc}
                  onChange={(e) => setFormShortDesc(e.target.value)}
                  placeholder="Brief 1-sentence overview"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                />
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Full Description / Overview</label>
                <textarea
                  rows={3}
                  value={formFullDesc}
                  onChange={(e) => setFormFullDesc(e.target.value)}
                  placeholder="Detailed engineering overview"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">The Engineering Problem</label>
                  <textarea
                    rows={3}
                    value={formProblem}
                    onChange={(e) => setFormProblem(e.target.value)}
                    placeholder="What problem did this project solve?"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none font-sans"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">The Implemented Solution</label>
                  <textarea
                    rows={3}
                    value={formSolution}
                    onChange={(e) => setFormSolution(e.target.value)}
                    placeholder="How was it engineered and built?"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Architecture Pipeline</label>
                <input
                  type="text"
                  value={formArchitecture}
                  onChange={(e) => setFormArchitecture(e.target.value)}
                  placeholder="React UI → REST API Gateway → Python Core → LLM Layer → State Store"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Verified Metrics (1 per line)</label>
                  <textarea
                    rows={3}
                    value={formMetrics}
                    onChange={(e) => setFormMetrics(e.target.value)}
                    placeholder="Reduced planning time by 80% for 50+ users&#10;Sub-second timetable recalculations"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Engineering Decisions (1 per line)</label>
                  <textarea
                    rows={3}
                    value={formDecisions}
                    onChange={(e) => setFormDecisions(e.target.value)}
                    placeholder="Decoupled timetable algorithm via REST API&#10;Integrated token-caching for YouTube Data API"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={formGithub}
                    onChange={(e) => setFormGithub(e.target.value)}
                    placeholder="https://github.com/AlgoSculptor629/..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Demo / Deployment URL</label>
                  <input
                    type="text"
                    value={formDemo}
                    onChange={(e) => setFormDemo(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                  <input
                    type="checkbox"
                    checked={formPublished}
                    onChange={(e) => setFormPublished(e.target.checked)}
                    className="rounded text-cyan-500 focus:ring-cyan-400"
                  />
                  <span>Published on Public Site</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                  <input
                    type="checkbox"
                    checked={formFeatured}
                    onChange={(e) => setFormFeatured(e.target.checked)}
                    className="rounded text-cyan-500 focus:ring-cyan-400"
                  />
                  <span>Featured Project</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold flex items-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Project Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

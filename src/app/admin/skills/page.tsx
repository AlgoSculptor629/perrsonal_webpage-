'use client';

import { useState, useEffect } from 'react';
import { Skill, Certification } from '@/types';
import { getSkills, getCertifications } from '@/lib/data-service';
import { createClient } from '@/lib/supabase/client';
import {
  Sparkles,
  Award,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  CheckCircle2,
} from 'lucide-react';

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  // New Skill form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<Skill['category']>('AI / ML');
  const [newSkillHighlight, setNewSkillHighlight] = useState(true);

  // New Cert form
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certYear, setCertYear] = useState('2024');
  const [certUrl, setCertUrl] = useState('');
  const [certSkills, setCertSkills] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [sData, cData] = await Promise.all([getSkills(), getCertifications()]);
    setSkills(sData);
    setCertifications(cData);
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const skill: Skill = {
      id: `sk-${Date.now()}`,
      category: newSkillCat,
      name: newSkillName.trim(),
      highlight: newSkillHighlight,
      order_index: skills.length + 1,
    };

    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('skills').upsert([skill]);
      } catch (err) {
        console.error('Skill save error:', err);
      }
    }

    setSkills((prev) => [...prev, skill]);
    setNewSkillName('');
    setNotification(`Added skill "${skill.name}".`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDeleteSkill = async (id: string) => {
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('skills').delete().eq('id', id);
      } catch (err) {
        console.error('Delete skill error:', err);
      }
    }
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certTitle.trim()) return;

    const skillsArr = certSkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const cert: Certification = {
      id: editingCert?.id || `cert-${Date.now()}`,
      title: certTitle.trim(),
      issuer: certIssuer.trim(),
      issue_year: certYear.trim(),
      credential_url: certUrl.trim(),
      skills_covered: skillsArr,
      order_index: certifications.length + 1,
    };

    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('certifications').upsert([cert]);
      } catch (err) {
        console.error('Cert save error:', err);
      }
    }

    if (editingCert) {
      setCertifications((prev) => prev.map((c) => (c.id === cert.id ? cert : c)));
    } else {
      setCertifications((prev) => [...prev, cert]);
    }

    setNotification(`Certification "${cert.title}" saved.`);
    setTimeout(() => setNotification(null), 3000);
    setCertModalOpen(false);
    setEditingCert(null);
  };

  const handleDeleteCert = async (id: string) => {
    if (!confirm('Delete this certification record?')) return;
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('certifications').delete().eq('id', id);
      } catch (err) {
        console.error('Delete cert error:', err);
      }
    }
    setCertifications((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Stack & Credentials
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Skills & Certifications CMS
          </h1>
        </div>
      </div>

      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Skills Manager */}
      <div className="glass-panel p-6 rounded-2xl border border-white/[0.08]">
        <h2 className="text-lg font-display font-bold text-white mb-4">
          Add New Technical Skill
        </h2>

        <form onSubmit={handleAddSkill} className="flex flex-wrap gap-3 items-end mb-6 text-xs font-mono">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-zinc-400 mb-1">Skill Name</label>
            <input
              type="text"
              required
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              placeholder="e.g. LangChain, Docker, Redis"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
            />
          </div>

          <div className="w-48">
            <label className="block text-zinc-400 mb-1">Category</label>
            <select
              value={newSkillCat}
              onChange={(e) => setNewSkillCat(e.target.value as Skill['category'])}
              className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
            >
              <option value="Languages">Languages</option>
              <option value="AI / ML">AI / ML</option>
              <option value="Backend / APIs">Backend / APIs</option>
              <option value="Frontend">Frontend</option>
              <option value="Database">Database</option>
              <option value="Tools & Platforms">Tools & Platforms</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pb-2">
            <label className="flex items-center gap-1.5 cursor-pointer text-zinc-300">
              <input
                type="checkbox"
                checked={newSkillHighlight}
                onChange={(e) => setNewSkillHighlight(e.target.checked)}
                className="rounded text-cyan-500"
              />
              <span>Highlight</span>
            </label>
          </div>

          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-200"
            >
              <span>{skill.name}</span>
              <span className="text-[9px] text-zinc-500 uppercase">({skill.category})</span>
              <button
                onClick={() => handleDeleteSkill(skill.id)}
                className="text-zinc-500 hover:text-red-400 ml-1"
                title="Remove"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Certifications Manager */}
      <div className="glass-panel p-6 rounded-2xl border border-white/[0.08]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-display font-bold text-white">
            Industry & Academic Certifications
          </h2>
          <button
            onClick={() => {
              setEditingCert(null);
              setCertTitle('');
              setCertIssuer('');
              setCertYear('2024');
              setCertUrl('');
              setCertSkills('');
              setCertModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-zinc-950 text-xs font-mono font-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-4 rounded-xl glass-card border border-white/[0.08] flex items-center justify-between"
            >
              <div>
                <h4 className="text-xs font-bold text-white">{cert.title}</h4>
                <div className="text-[11px] font-mono text-cyan-400">
                  {cert.issuer} ({cert.issue_year})
                </div>
              </div>
              <button
                onClick={() => handleDeleteCert(cert.id)}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-white/[0.05]"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cert Modal */}
      {certModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-lg glass-panel p-6 rounded-2xl border border-white/[0.12] text-xs font-mono space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h3 className="text-base font-display font-bold text-white">Add Certification</h3>
              <button onClick={() => setCertModalOpen(false)}>
                <X className="w-4 h-4 text-zinc-400" />
              </button>
            </div>

            <form onSubmit={handleSaveCert} className="space-y-3">
              <div>
                <label className="block text-zinc-400 mb-1">Certification Title</label>
                <input
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="e.g. Deep Learning Specialization"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Issuer / University</label>
                <input
                  type="text"
                  required
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  placeholder="e.g. NPTEL, IIT Kharagpur / Coursera"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Year</label>
                  <input
                    type="text"
                    value={certYear}
                    onChange={(e) => setCertYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Verification URL</label>
                  <input
                    type="text"
                    value={certUrl}
                    onChange={(e) => setCertUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Skills Covered (Comma separated)</label>
                <input
                  type="text"
                  value={certSkills}
                  onChange={(e) => setCertSkills(e.target.value)}
                  placeholder="Neural Networks, PyTorch, Backpropagation"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setCertModalOpen(false)}
                  className="px-3 py-1.5 text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-zinc-950 font-bold"
                >
                  Save Certification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

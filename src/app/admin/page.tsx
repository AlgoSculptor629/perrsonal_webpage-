'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FolderGit2,
  GraduationCap,
  Sparkles,
  Activity,
  User,
  Plus,
  ArrowUpRight,
  Database,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { getProjects, getSemesters, getSkills, getCertifications, getCurrentStatus } from '@/lib/data-service';
import { Project, Semester } from '@/types';

export default function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [pResult, sResult] = await Promise.allSettled([getProjects(), getSemesters()]);

      const pData = pResult.status === 'fulfilled' ? pResult.value : [];
      const sData = sResult.status === 'fulfilled' ? sResult.value : [];

      setProjects(pData);
      setSemesters(sData);
      setLoading(false);
    }

    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-16 rounded-2xl bg-white/[0.04] border border-white/[0.06]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="h-28 rounded-2xl bg-white/[0.04] border border-white/[0.06]" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-44 rounded-2xl bg-white/[0.04] border border-white/[0.06]" />
          ))}
        </div>
      </div>
    );
  }

  const completedProjects = projects.filter((p) => p.status === 'completed').length;
  const inProgressProjects = projects.filter((p) => p.status === 'in_progress').length;
  const latestSem = semesters.length > 0 ? semesters[semesters.length - 1] : null;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Live Database Connected
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            CMS Dashboard Overview
          </h1>
        </div>

        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </Link>
      </div>

      {/* Overview Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-white/[0.08]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-zinc-400 uppercase">Projects</span>
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-display font-bold text-white mb-1">
            {projects.length}
          </div>
          <div className="text-[11px] font-mono text-zinc-400">
            {completedProjects} Completed • {inProgressProjects} In Progress
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-zinc-400 uppercase">Latest Result</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-display font-bold text-emerald-400 mb-1">
            {latestSem ? `${latestSem.spi.toFixed(2)} SPI` : '9.85 SPI'}
          </div>
          <div className="text-[11px] font-mono text-zinc-400">
            Semester {latestSem ? latestSem.sem_number : '4'} Recorded
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-zinc-400 uppercase">Semesters</span>
            <GraduationCap className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-display font-bold text-white mb-1">
            {semesters.length}
          </div>
          <div className="text-[11px] font-mono text-zinc-400">
            Laxmi Institute of Technology
          </div>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/[0.08]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-zinc-400 uppercase">CMS Health</span>
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-xl font-display font-bold text-cyan-300 mb-1">
            Self-Editable
          </div>
          <div className="text-[11px] font-mono text-zinc-400">
            Zero redeployment needed
          </div>
        </div>
      </div>

      {/* Quick Action Hubs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <Link
          href="/admin/projects"
          className="p-6 rounded-2xl glass-card border border-white/[0.08] hover:border-cyan-500/40 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h3 className="text-base font-display font-bold text-white mb-1">
            Manage Projects & Case Studies
          </h3>
          <p className="text-xs text-zinc-400">
            Add new projects, update Aegis specs, edit metrics, architecture, or publish/draft status.
          </p>
        </Link>

        <Link
          href="/admin/academics"
          className="p-6 rounded-2xl glass-card border border-white/[0.08] hover:border-purple-500/40 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h3 className="text-base font-display font-bold text-white mb-1">
            Academics & Semester SPI
          </h3>
          <p className="text-xs text-zinc-400">
            Add Semester 5, 6, 7 results, update SPI metrics, and append new university coursework.
          </p>
        </Link>

        <Link
          href="/admin/profile"
          className="p-6 rounded-2xl glass-card border border-white/[0.08] hover:border-emerald-500/40 transition-all group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <User className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h3 className="text-base font-display font-bold text-white mb-1">
            Profile, Resume & Site Settings
          </h3>
          <p className="text-xs text-zinc-400">
            Update hero tagline, upload/change PDF resume URL, contact phone/email, or toggle sections.
          </p>
        </Link>
      </div>
    </div>
  );
}

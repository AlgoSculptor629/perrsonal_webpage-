'use client';

import { useState, useEffect } from 'react';
import { Profile, SiteSettings } from '@/types';
import { getProfile, getSiteSettings } from '@/lib/data-service';
import { createClient } from '@/lib/supabase/client';
import { User, Save, CheckCircle2, Sliders, FileText, Phone, Mail, MapPin } from 'lucide-react';

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Profile Form
  const [name, setName] = useState('');
  const [positioning, setPositioning] = useState('');
  const [tagline, setTagline] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [expectedGrad, setExpectedGrad] = useState('');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('');
  const [targetRoles, setTargetRoles] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [uploadingResume, setUploadingResume] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success && data.url) {
        setResumeUrl(data.url);
        setNotification(`Resume "${file.name}" uploaded successfully! Remember to click "Save All Configuration".`);
        setTimeout(() => setNotification(null), 4000);
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch {
      alert('Error uploading resume file.');
    } finally {
      setUploadingResume(false);
    }
  };

  // Settings
  const [heroPrefix, setHeroPrefix] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [availability, setAvailability] = useState('');
  const [showAcademicGraph, setShowAcademicGraph] = useState(true);
  const [showAiAssistant, setShowAiAssistant] = useState(true);
  const [showEngineering, setShowEngineering] = useState(true);

  useEffect(() => {
    async function load() {
      const [pData, sData] = await Promise.all([getProfile(), getSiteSettings()]);
      setProfile(pData);
      setSettings(sData);

      setName(pData.name);
      setPositioning(pData.positioning);
      setTagline(pData.tagline);
      setLocation(pData.location);
      setEmail(pData.email);
      setPhone(pData.phone);
      setLinkedin(pData.linkedin_url);
      setGithub(pData.github_url);
      setExpectedGrad(pData.expected_graduation);
      setCollege(pData.college);
      setDegree(pData.degree);
      setTargetRoles(pData.target_roles.join(', '));
      setResumeUrl(pData.resume_url);

      setHeroPrefix(sData.hero_title_prefix);
      setHeroSubtitle(sData.hero_subtitle);
      setAvailability(sData.availability_status);
      setShowAcademicGraph(sData.show_academic_graph);
      setShowAiAssistant(sData.show_ai_assistant);
      setShowEngineering(sData.show_engineering_section);
    }
    load();
  }, []);

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();

    const rolesArr = targetRoles
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);

    const updatedProfile: Profile = {
      name: name.trim(),
      positioning: positioning.trim(),
      tagline: tagline.trim(),
      location: location.trim(),
      email: email.trim(),
      phone: phone.trim(),
      linkedin_url: linkedin.trim(),
      github_url: github.trim(),
      expected_graduation: expectedGrad.trim(),
      college: college.trim(),
      degree: degree.trim(),
      target_roles: rolesArr,
      resume_url: resumeUrl.trim() || '/resume.pdf',
    };

    const updatedSettings: SiteSettings = {
      hero_title_prefix: heroPrefix.trim(),
      hero_name: name.trim(),
      hero_subtitle: heroSubtitle.trim(),
      hero_tagline: tagline.trim(),
      availability_status: availability.trim(),
      show_academic_graph: showAcademicGraph,
      show_ai_assistant: showAiAssistant,
      show_engineering_section: showEngineering,
    };

    const supabase = createClient();
    if (supabase) {
      try {
        await Promise.all([
          supabase.from('profiles').upsert([updatedProfile]),
          supabase
            .from('site_settings')
            .upsert([{ key: 'general', value: updatedSettings }]),
        ]);
      } catch (err) {
        console.error('Supabase profile save error:', err);
      }
    }

    setProfile(updatedProfile);
    setSettings(updatedSettings);
    setNotification('Profile and site settings successfully saved.');
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Profile & Global Configuration
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Profile & Site Settings CMS
          </h1>
        </div>
      </div>

      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      <form onSubmit={handleSaveAll} className="space-y-8 text-xs font-mono">
        
        {/* Profile Details */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] space-y-4">
          <h2 className="text-base font-display font-bold text-white mb-2">
            1. Core Identity & Hero Headline
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Hero Subtitle</label>
              <input
                type="text"
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                placeholder="CSE × AI/ML × FULL-STACK"
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 mb-1 uppercase">Tagline / Mission Statement</label>
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Building intelligent systems and shipping them as real products."
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-zinc-400 mb-1 uppercase">Availability Ticker Status</label>
            <input
              type="text"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="Available for Summer 2025/2026 Internships"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
            />
          </div>
        </div>

        {/* Contact & Links */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] space-y-4">
          <h2 className="text-base font-display font-bold text-white mb-2">
            2. Contact Details & Resume URL
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-zinc-400 mb-1 uppercase">GitHub Profile URL</label>
              <input
                type="text"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 uppercase">LinkedIn Profile URL</label>
              <input
                type="text"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 uppercase">Resume Document / PDF Link</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  placeholder="/resume or /uploads/... or https://..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
                <label className="cursor-pointer px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 whitespace-nowrap flex items-center gap-1.5 transition-colors">
                  <FileText className="w-3.5 h-3.5" />
                  <span>{uploadingResume ? 'Uploading...' : 'Upload Doc'}</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploadingResume}
                  />
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 mb-1 uppercase">Target Internship Roles (Comma separated)</label>
            <input
              type="text"
              value={targetRoles}
              onChange={(e) => setTargetRoles(e.target.value)}
              placeholder="AI/ML Intern, Full-Stack Developer Intern, Software Engineering Intern"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
            />
          </div>
        </div>

        {/* Section Visibility Toggles */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] space-y-4">
          <h2 className="text-base font-display font-bold text-white mb-2">
            3. Homepage Section Visibility
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <input
                type="checkbox"
                checked={showAcademicGraph}
                onChange={(e) => setShowAcademicGraph(e.target.checked)}
                className="rounded text-cyan-500"
              />
              <span className="text-zinc-200">Show Academic SPI Journey</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <input
                type="checkbox"
                checked={showEngineering}
                onChange={(e) => setShowEngineering(e.target.checked)}
                className="rounded text-purple-500"
              />
              <span className="text-zinc-200">Show Engineering Section</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <input
                type="checkbox"
                checked={showAiAssistant}
                onChange={(e) => setShowAiAssistant(e.target.checked)}
                className="rounded text-emerald-500"
              />
              <span className="text-zinc-200">Enable Ask Aryan AI</span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-cyan-500/25 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save All Configuration</span>
          </button>
        </div>

      </form>
    </div>
  );
}

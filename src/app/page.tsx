'use client';

import { useState, useEffect } from 'react';
import {
  Profile,
  Project,
  Semester,
  Certification,
  Leadership,
  CurrentStatusItem,
  SiteSettings,
  CaseStudyDeepDive,
  BlogPost,
} from '@/types';
import {
  getProfile,
  getProjects,
  getSemesters,
  getCertifications,
  getLeadership,
  getCurrentStatus,
  getSiteSettings,
  getFeaturedCaseStudies,
  getBlogPosts,
} from '@/lib/data-service';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { RecruiterSnapshot } from '@/components/hero/RecruiterSnapshot';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { AcademicJourney } from '@/components/academics/AcademicJourney';
import { SkillsMatrix } from '@/components/skills/SkillsMatrix';
import { CertificationsSection } from '@/components/skills/CertificationsSection';
import { LeadershipSection } from '@/components/skills/LeadershipSection';
import { CurrentlySection } from '@/components/current/CurrentlySection';
import { AboutSection } from '@/components/about/AboutSection';
import { CaseStudySection } from '@/components/casestudy/CaseStudySection';
import { BlogSection } from '@/components/blog/BlogSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { AskAryanAI } from '@/components/ai/AskAryanAI';
import { Footer } from '@/components/footer/Footer';

export default function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [leadership, setLeadership] = useState<Leadership[]>([]);
  const [statusItems, setStatusItems] = useState<CurrentStatusItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [caseStudies, setCaseStudies] = useState<CaseStudyDeepDive[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          profData,
          projData,
          semData,
          certData,
          leadData,
          statusData,
          settingsData,
          caseData,
          blogData,
        ] = await Promise.all([
          getProfile(),
          getProjects(),
          getSemesters(),
          getCertifications(),
          getLeadership(),
          getCurrentStatus(),
          getSiteSettings(),
          getFeaturedCaseStudies(),
          getBlogPosts(),
        ]);

        setProfile(profData);
        setProjects(projData);
        setSemesters(semData);
        setCertifications(certData);
        setLeadership(leadData);
        setStatusItems(statusData);
        setSiteSettings(settingsData);
        setCaseStudies(caseData);
        setBlogPosts(blogData);
      } catch (err) {
        console.error('Failed to load portfolio data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading || !profile || !siteSettings) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050608]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
          <span className="text-xs font-mono text-cyan-300 tracking-wider">
            LOADING SYSTEMS...
          </span>
        </div>
      </div>
    );
  }

  const latestSemester = semesters.length > 0 ? semesters[semesters.length - 1] : null;

  return (
    <main className="min-h-screen bg-[#050608] text-[#EDEDED] relative overflow-hidden">
      {/* Navigation */}
      <Navbar
        resumeUrl={profile.resume_url}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Hero — Terminal HUD replaces 3D canvas */}
      <HeroSection
        profile={profile}
        settings={siteSettings}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Verified Recruiter Snapshot (SPI, Semesters) */}
      <RecruiterSnapshot
        latestSpi={latestSemester ? latestSemester.spi : 9.85}
        completedSemesters={semesters.length || 4}
      />

      {/* Featured Projects with Problem/Solution + Metrics */}
      <ProjectsSection projects={projects} />

      {/* Deep-Dive Case Studies (AEGIS & Jarvis) */}
      {caseStudies.length > 0 && <CaseStudySection caseStudies={caseStudies} />}

      {/* Academic Trajectory (8.59 → 9.85 SPI) */}
      {siteSettings.show_academic_graph && <AcademicJourney semesters={semesters} />}

      {/* Tiered Skills Pyramid + Certifications + Leadership */}
      <section className="py-8 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SkillsMatrix />
          <CertificationsSection certifications={certifications} />
          <LeadershipSection leadership={leadership} />
        </div>
      </section>

      {/* Engineering Thought Leadership / Blog */}
      {blogPosts.length > 0 && <BlogSection posts={blogPosts} />}

      {/* Live Status & Currently Hub */}
      <CurrentlySection statusItems={statusItems} />

      {/* About / Engineering Narrative */}
      <AboutSection profile={profile} />

      {/* Contact with Hiring Signals HUD */}
      <ContactSection profile={profile} />

      {/* Floating Ask Aryan AI Assistant */}
      {siteSettings.show_ai_assistant && (
        <AskAryanAI
          isOpen={aiAssistantOpen}
          onClose={() => setAiAssistantOpen(false)}
          onOpen={() => setAiAssistantOpen(true)}
        />
      )}

      {/* Footer */}
      <Footer />
    </main>
  );
}

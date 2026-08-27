'use client';

import { useState, useEffect } from 'react';
import {
  Profile,
  Project,
  Semester,
  Skill,
  Certification,
  Leadership,
  CurrentStatusItem,
  SiteSettings,
} from '@/types';
import {
  getProfile,
  getProjects,
  getSemesters,
  getSkills,
  getCertifications,
  getLeadership,
  getCurrentStatus,
  getSiteSettings,
} from '@/lib/data-service';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { RecruiterSnapshot } from '@/components/hero/RecruiterSnapshot';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { EngineeringSection } from '@/components/engineering/EngineeringSection';
import { AcademicJourney } from '@/components/academics/AcademicJourney';
import { SkillsMatrix } from '@/components/skills/SkillsMatrix';
import { CertificationsSection } from '@/components/skills/CertificationsSection';
import { LeadershipSection } from '@/components/skills/LeadershipSection';
import { CurrentlySection } from '@/components/current/CurrentlySection';
import { AboutSection } from '@/components/about/AboutSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { AskAryanAI } from '@/components/ai/AskAryanAI';
import { Footer } from '@/components/footer/Footer';

export default function HomePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [leadership, setLeadership] = useState<Leadership[]>([]);
  const [statusItems, setStatusItems] = useState<CurrentStatusItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          profData,
          projData,
          semData,
          skillsData,
          certData,
          leadData,
          statusData,
          settingsData,
        ] = await Promise.all([
          getProfile(),
          getProjects(),
          getSemesters(),
          getSkills(),
          getCertifications(),
          getLeadership(),
          getCurrentStatus(),
          getSiteSettings(),
        ]);

        setProfile(profData);
        setProjects(projData);
        setSemesters(semData);
        setSkills(skillsData);
        setCertifications(certData);
        setLeadership(leadData);
        setStatusItems(statusData);
        setSiteSettings(settingsData);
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
            INITIALIZING QUANTUM CORE...
          </span>
        </div>
      </div>
    );
  }

  const latestSemester = semesters.length > 0 ? semesters[semesters.length - 1] : null;

  return (
    <main className="min-h-screen bg-[#050608] text-[#EDEDED] relative overflow-hidden">
      {/* Dynamic Top Navbar */}
      <Navbar
        resumeUrl={profile.resume_url}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Hero Section with 3D Canvas */}
      <HeroSection
        profile={profile}
        settings={siteSettings}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* Verified Recruiter Snapshot HUD */}
      <RecruiterSnapshot
        latestSpi={latestSemester ? latestSemester.spi : 9.85}
        completedSemesters={semesters.length || 4}
      />

      {/* Featured Projects & Case Studies */}
      <ProjectsSection projects={projects} />

      {/* Engineering Deep Dive & Architecture Flow */}
      {siteSettings.show_engineering_section && <EngineeringSection />}

      {/* Academic Trajectory (8.59 -> 9.85 SPI) */}
      {siteSettings.show_academic_graph && <AcademicJourney semesters={semesters} />}

      {/* Skills Matrix, Certifications & Leadership */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SkillsMatrix skills={skills} />
          <CertificationsSection certifications={certifications} />
          <LeadershipSection leadership={leadership} />
        </div>
      </section>

      {/* Live State & Currently Hub */}
      <CurrentlySection statusItems={statusItems} />

      {/* About Section */}
      <AboutSection profile={profile} />

      {/* Contact Section */}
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

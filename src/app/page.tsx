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
import { ClientShell } from './ClientShell';

export default async function HomePage() {
  const [
    profile,
    projects,
    semesters,
    certifications,
    leadership,
    statusItems,
    siteSettings,
    caseStudies,
    blogPosts,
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

  return (
    <ClientShell
      profile={profile}
      projects={projects}
      semesters={semesters}
      certifications={certifications}
      leadership={leadership}
      statusItems={statusItems}
      siteSettings={siteSettings}
      caseStudies={caseStudies}
      blogPosts={blogPosts}
    />
  );
}

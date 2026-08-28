import {
  Profile,
  Project,
  Semester,
  Skill,
  Certification,
  Leadership,
  CurrentStatusItem,
  SiteSettings,
  ContactMessage,
  TieredSkillGroup,
  BlogPost,
  CaseStudyDeepDive
} from '@/types';
import {
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SEMESTERS,
  INITIAL_SKILLS,
  INITIAL_CERTIFICATIONS,
  INITIAL_LEADERSHIP,
  INITIAL_CURRENT_STATUS,
  INITIAL_SITE_SETTINGS,
  TIERED_SKILL_GROUPS,
  FEATURED_CASE_STUDIES,
  INITIAL_BLOG_POSTS
} from './seed-data';
import { createClient } from './supabase/client';


export async function getProfile(): Promise<Profile> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase.from('profiles').select('*').limit(1).single();
      if (data && !error) return data as Profile;
    } catch {
      // Fallback
    }
  }
  return INITIAL_PROFILE;
}

export async function getProjects(): Promise<Project[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('order_index', { ascending: true });
      if (data && data.length > 0 && !error) return data as Project[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getSemesters(): Promise<Semester[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('semesters')
        .select('*')
        .order('sem_number', { ascending: true });
      if (data && data.length > 0 && !error) return data as Semester[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_SEMESTERS;
}

export async function getSkills(): Promise<Skill[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('order_index', { ascending: true });
      if (data && data.length > 0 && !error) return data as Skill[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_SKILLS;
}

export async function getCertifications(): Promise<Certification[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('order_index', { ascending: true });
      if (data && data.length > 0 && !error) return data as Certification[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_CERTIFICATIONS;
}

export async function getLeadership(): Promise<Leadership[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('leadership')
        .select('*')
        .order('order_index', { ascending: true });
      if (data && data.length > 0 && !error) return data as Leadership[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_LEADERSHIP;
}

export async function getCurrentStatus(): Promise<CurrentStatusItem[]> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('current_status')
        .select('*')
        .order('order_index', { ascending: true });
      if (data && data.length > 0 && !error) return data as CurrentStatusItem[];
    } catch {
      // Fallback
    }
  }
  return INITIAL_CURRENT_STATUS;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'general')
        .single();
      if (data && data.value && !error) return data.value as SiteSettings;
    } catch {
      // Fallback
    }
  }
  return INITIAL_SITE_SETTINGS;
}

export async function getTieredSkills(): Promise<TieredSkillGroup[]> {
  return TIERED_SKILL_GROUPS;
}

export async function getFeaturedCaseStudies(): Promise<CaseStudyDeepDive[]> {
  return FEATURED_CASE_STUDIES;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyDeepDive | null> {
  return FEATURED_CASE_STUDIES.find((c) => c.slug === slug) || null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return INITIAL_BLOG_POSTS;
}

export async function saveContactMessage(msg: { name: string; email: string; message: string }): Promise<{ success: boolean; error?: string }> {
  const supabase = createClient();
  if (supabase) {
    try {
      const { error } = await supabase.from('messages').insert([msg]);
      if (error) throw error;
      return { success: true };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send message via database';
      return { success: false, error: message };
    }
  }
  // If Supabase not connected yet, simulate successful receipt for smooth offline demonstration
  return { success: true };
}


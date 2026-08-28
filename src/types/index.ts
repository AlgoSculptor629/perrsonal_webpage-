export type ProjectStatus = 'completed' | 'in_progress' | 'planned' | 'archived';

export interface Profile {
  id?: string;
  name: string;
  positioning: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  github_url: string;
  expected_graduation: string;
  college: string;
  degree: string;
  target_roles: string[];
  resume_url: string;
  bio?: string;
  avatar_url?: string;
  updated_at?: string;
}

export interface ProjectTechnology {
  name: string;
  category?: 'language' | 'frontend' | 'backend' | 'ai_ml' | 'database' | 'tool';
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  category: string;
  problem: string;
  solution: string;
  features: string[];
  architecture?: string;
  engineering_decisions?: string[];
  metrics?: string[];
  github_url?: string;
  demo_url?: string;
  video_url?: string;
  cover_image?: string;
  date?: string;
  order_index: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Semester {
  id: string;
  sem_number: number;
  spi: number;
  cgpa?: number;
  academic_year: string;
  courses: string[];
  highlights?: string;
  order_index: number;
}

export interface Skill {
  id: string;
  category: 'Languages' | 'Frontend' | 'Backend / APIs' | 'AI / ML' | 'Database' | 'Tools & Platforms';
  name: string;
  highlight?: boolean;
  order_index: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issue_year: string;
  credential_url?: string;
  skills_covered: string[];
  order_index: number;
}

export interface Leadership {
  id: string;
  role: string;
  organization: string;
  description: string;
  impact_stats: string;
  order_index: number;
}

export interface CurrentStatusItem {
  id: string;
  category: 'building' | 'learning' | 'exploring' | 'targeting';
  title: string;
  description: string;
  tag?: string;
  order_index: number;
  is_active: boolean;
}

export interface SiteSettings {
  hero_title_prefix: string;
  hero_name: string;
  hero_subtitle: string;
  hero_tagline: string;
  availability_status: string;
  show_academic_graph: boolean;
  show_ai_assistant: boolean;
  show_engineering_section: boolean;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
  read?: boolean;
}

export interface TieredSkillGroup {
  tier: 'Tier 1: Expert' | 'Tier 2: Strong' | 'Tier 3: Proficient';
  tagline: string;
  skills: {
    name: string;
    specialization?: string;
    icon?: string;
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content?: string;
  category: string;
  readTime: string;
  publishedDate: string;
  tags: string[];
  externalUrl?: string;
}

export interface CaseStudyDeepDive {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  problem: string;
  problemConstraints: string[];
  approach: string;
  architectureDiagram: string;
  tradeoffs: {
    decision: string;
    chosen: string;
    alternative: string;
    rationale: string;
  }[];
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
  postMortem: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}


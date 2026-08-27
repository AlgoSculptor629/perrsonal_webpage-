-- Supabase PostgreSQL Schema for Aryan Kushwaha's Portfolio & CMS
-- Run this in your Supabase SQL Editor to set up all tables and Row Level Security (RLS) policies

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    positioning TEXT NOT NULL,
    tagline TEXT NOT NULL,
    location TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    linkedin_url TEXT NOT NULL,
    github_url TEXT NOT NULL,
    expected_graduation TEXT NOT NULL,
    college TEXT NOT NULL,
    degree TEXT NOT NULL,
    target_roles TEXT[] NOT NULL DEFAULT '{}',
    resume_url TEXT NOT NULL DEFAULT '/resume.pdf',
    bio TEXT,
    avatar_url TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('completed', 'in_progress', 'planned', 'archived')),
    featured BOOLEAN DEFAULT true,
    category TEXT NOT NULL,
    technologies TEXT[] NOT NULL DEFAULT '{}',
    problem TEXT NOT NULL,
    solution TEXT NOT NULL,
    features TEXT[] NOT NULL DEFAULT '{}',
    architecture TEXT,
    engineering_decisions TEXT[] DEFAULT '{}',
    metrics TEXT[] DEFAULT '{}',
    github_url TEXT,
    demo_url TEXT,
    video_url TEXT,
    cover_image TEXT,
    date TEXT,
    order_index INTEGER DEFAULT 0,
    published BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Academic Semesters Table
CREATE TABLE IF NOT EXISTS public.semesters (
    id TEXT PRIMARY KEY,
    sem_number INTEGER UNIQUE NOT NULL,
    spi NUMERIC(4,2) NOT NULL,
    cgpa NUMERIC(4,2),
    academic_year TEXT NOT NULL,
    courses TEXT[] NOT NULL DEFAULT '{}',
    highlights TEXT,
    order_index INTEGER DEFAULT 0
);

-- 4. Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    name TEXT NOT NULL,
    highlight BOOLEAN DEFAULT false,
    order_index INTEGER DEFAULT 0
);

-- 5. Certifications Table
CREATE TABLE IF NOT EXISTS public.certifications (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    issuer TEXT NOT NULL,
    issue_year TEXT NOT NULL,
    credential_url TEXT,
    skills_covered TEXT[] DEFAULT '{}',
    order_index INTEGER DEFAULT 0
);

-- 6. Leadership & Extracurriculars
CREATE TABLE IF NOT EXISTS public.leadership (
    id TEXT PRIMARY KEY,
    role TEXT NOT NULL,
    organization TEXT NOT NULL,
    description TEXT NOT NULL,
    impact_stats TEXT NOT NULL,
    order_index INTEGER DEFAULT 0
);

-- 7. Current Status & Learning Hub
CREATE TABLE IF NOT EXISTS public.current_status (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL CHECK (category IN ('building', 'learning', 'exploring', 'targeting')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    tag TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true
);

-- 8. Contact Form Messages
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. Site Settings
CREATE TABLE IF NOT EXISTS public.site_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.semesters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.current_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public READ policies (for portfolio visitors)
CREATE POLICY "Allow public read on profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Allow public read on published projects" ON public.projects FOR SELECT USING (published = true);
CREATE POLICY "Allow public read on semesters" ON public.semesters FOR SELECT USING (true);
CREATE POLICY "Allow public read on skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Allow public read on certifications" ON public.certifications FOR SELECT USING (true);
CREATE POLICY "Allow public read on leadership" ON public.leadership FOR SELECT USING (true);
CREATE POLICY "Allow public read on active status" ON public.current_status FOR SELECT USING (is_active = true);
CREATE POLICY "Allow public read on site settings" ON public.site_settings FOR SELECT USING (true);

-- Public INSERT policy for contact form messages
CREATE POLICY "Allow public to send messages" ON public.messages FOR INSERT WITH CHECK (true);

-- Authenticated FULL CRUD policies for Admin
CREATE POLICY "Allow authenticated full access on profiles" ON public.profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on semesters" ON public.semesters FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on skills" ON public.skills FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on certifications" ON public.certifications FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on leadership" ON public.leadership FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on current_status" ON public.current_status FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on messages" ON public.messages FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Allow authenticated full access on site_settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Supabase Storage Bucket for Portfolio Media
INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public read on portfolio-media" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio-media');
CREATE POLICY "Allow authenticated upload on portfolio-media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'portfolio-media');
CREATE POLICY "Allow authenticated update/delete on portfolio-media" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'portfolio-media');

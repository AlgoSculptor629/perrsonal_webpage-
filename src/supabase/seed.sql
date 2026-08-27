-- Initial Database Seeding for Aryan Kushwaha's Portfolio

-- 1. Profile
INSERT INTO public.profiles (
    name, positioning, tagline, location, email, phone,
    linkedin_url, github_url, expected_graduation, college, degree,
    target_roles, resume_url, bio
) VALUES (
    'Aryan Kushwaha',
    'CSE Student × AI/ML × Full-Stack Developer',
    'Building intelligent systems and shipping them as real products.',
    'Vapi, Gujarat, India',
    'svgaryankushwaha9737@gmail.com',
    '+91 90540 31862',
    'https://www.linkedin.com/in/aryan-kushwa-tech/',
    'https://github.com/AlgoSculptor629',
    'May 2028',
    'Laxmi Institute of Technology, Vapi',
    'B.E. Computer Science & Engineering',
    ARRAY['AI/ML Intern', 'Full-Stack Developer Intern', 'Software Engineering Intern'],
    '/resume.pdf',
    'Computer Science & Engineering undergraduate at Laxmi Institute of Technology with a strong 9.85 SPI academic record and a passionate focus on artificial intelligence, multi-agent systems, and scalable full-stack engineering.'
) ON CONFLICT DO NOTHING;

-- 2. Projects
INSERT INTO public.projects (
    id, title, slug, short_description, full_description, status, featured, category,
    technologies, problem, solution, features, architecture, engineering_decisions, metrics,
    github_url, demo_url, date, order_index, published
) VALUES
(
    'proj-1',
    'AI Study Sculptor',
    'ai-study-sculptor',
    'AI-powered exam scheduling platform that generates syllabus-aware study timetables with real-time adaptive progress tracking.',
    'An intelligent study orchestration platform designed to eliminate planning friction for university exams. AI Study Sculptor parses academic syllabi, dynamically allocates study blocks based on topic complexity and time-to-exam, and integrates an LLM-powered mock interview module for automated real-time feedback.',
    'completed',
    true,
    'AI & Full-Stack Application',
    ARRAY['Python', 'React.js', 'RESTful APIs', 'YouTube Data API', 'LLM Integration', 'CSS3'],
    'University students struggle with syllabus coverage, unstructured study schedules, and lack of real-time conceptual validation prior to examinations.',
    'Engineered an automated syllabus-aware timetable generation engine coupled with dynamic schedule adjustments, curated YouTube learning resources, and an interactive LLM mock test interface.',
    ARRAY[
        'Syllabus-aware automated study timetable generation',
        'Dynamic schedule adjustments based on student daily progress',
        'YouTube Data API integration for targeted video recommendations',
        'LLM-powered mock interview module with automated scoring & feedback',
        'Responsive React.js dashboard with progress analytics'
    ],
    'React UI → RESTful API Gateway → Python Scheduling Core & LLM Evaluation Layer → YouTube API Service → State & Schedule Store',
    ARRAY[
        'Decoupled timetable generation algorithm from the UI via RESTful API endpoints for asynchronous processing.',
        'Integrated YouTube Data API with token-caching to recommend precise lecture clips for unmastered syllabus topics.',
        'Engineered structured LLM prompt pipelines to generate consistent JSON-formatted mock interview evaluations.'
    ],
    ARRAY[
        'Reduced planning time by 80% for 50+ beta users',
        '99.4% reliable schedule generation across diverse syllabi',
        'Sub-second client-side timetable recalculations'
    ],
    'https://github.com/AlgoSculptor629',
    '',
    '2024',
    1,
    true
),
(
    'proj-2',
    'Smart Store Navigator',
    'smart-store-navigator',
    'Full-stack supermarket navigation concept combining AI-driven product discovery with real-time aisle mapping and analytics.',
    'A comprehensive retail navigation system bridging physical retail floor plans with intelligent digital routing. Smart Store Navigator enables real-time product discovery, interactive dynamic aisle route suggestions, and visual analytics dashboards for store footfall and inventory management.',
    'completed',
    true,
    'Full-Stack & Systems',
    ARRAY['React.js', 'Recharts', 'REST APIs', 'AI Product Discovery', 'Interactive Mapping', 'CSS3'],
    'Shoppers waste significant time locating niche items across expansive store aisles, while supermarket managers lack visual telemetry on foot traffic bottlenecks and inventory heatmaps.',
    'Architected a dual-sided web platform featuring dynamic 2D aisle routing for shoppers and an administrative analytics cockpit powered by Recharts for traffic patterns and competitor analysis.',
    ARRAY[
        'AI-driven product discovery and real-time multi-aisle search',
        'Dynamic route suggestions minimizing in-store transit time',
        'Category-based filtering and instant stock availability status',
        'Recharts analytics dashboards tracking store footfall and traffic patterns',
        'Inventory trend visualizations and market competitor analysis views'
    ],
    'React Client & Interactive Map → Route Optimization & Search Engine → Analytics Pipeline → Recharts Visualization Suite',
    ARRAY[
        'Constructed a topological graph model of store aisles to compute shortest pedestrian path between multiple shopping list items.',
        'Utilized optimized SVG coordinate mapping in React for smooth aisle highlighting without third-party heavy GIS dependencies.',
        'Integrated Recharts visual widgets to stream footfall density and inventory velocity metrics.'
    ],
    ARRAY[
        'Full supermarket floor plan mapping with multi-point route calculation',
        'Instant real-time search across hundreds of SKU categories',
        'Comprehensive footfall & inventory analytics dashboards'
    ],
    'https://github.com/AlgoSculptor629',
    '',
    '2024',
    2,
    true
),
(
    'proj-3',
    'Jarvis — AI Desktop Assistant',
    'jarvis-ai-desktop-assistant',
    'Voice-controlled desktop assistant utilizing a modular multi-agent architecture to execute complex OS tasks via natural language.',
    'An advanced desktop automation environment powered by autonomous cooperating agents. Jarvis translates natural voice commands into verified system actions, web browsing tasks, temporal scheduling, and structured knowledge queries.',
    'in_progress',
    true,
    'AI & Multi-Agent Systems',
    ARRAY['Python', 'Multi-Agent Architecture', 'Speech Recognition', 'System Automation', 'LLM APIs'],
    'Traditional desktop voice assistants are monolithic, brittle, and incapable of delegating specialized tasks across distinct system and web domains.',
    'Designed a decentralized multi-agent system where a central dispatcher parses user intent and routes execution to specialized sub-agents: WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, and AIAgent.',
    ARRAY[
        'Multi-Agent Execution Pipeline (Web, System, Time, Knowledge, AI)',
        'Real-time voice command capture and NLP intent classification',
        'Automated web search, article summarization, and browser control',
        'Local system automation (file operations, application control, volume, power)',
        'Time orchestration and intelligent reminders'
    ],
    'Voice Input → Speech-to-Text → Multi-Agent Dispatcher ⇄ [WebAgent | SystemAgent | TimeAgent | KnowledgeAgent | AIAgent] → OS / Web Execution → Audio / Visual Feedback',
    ARRAY[
        'Adopted an isolated agent contract model where each agent handles its own error boundaries and recovery without crashing the core dispatcher.',
        'Engineered prompt-driven semantic routing to minimize LLM token overhead during system-level commands.',
        'Employed asynchronous event loops to maintain real-time voice responsiveness during background sub-agent execution.'
    ],
    ARRAY[
        '5 Specialized Autonomous Sub-Agents operational',
        'Zero-latency dispatch for local OS commands',
        'Multi-step automated web task execution pipeline'
    ],
    'https://github.com/AlgoSculptor629/jarvis-aidesktop-assistant',
    '',
    '2024 - Present',
    3,
    true
),
(
    'proj-4',
    'Aegis',
    'aegis',
    'Next-generation engineering initiative currently in architecture and research phase.',
    'Project Aegis is an active engineering and research initiative by Aryan Kushwaha. System specifications, technology choices, and architectural documentation are actively being curated and will be published via the Admin CMS upon validation.',
    'planned',
    true,
    'AI / Systems Engineering',
    ARRAY['AI/ML', 'Systems Architecture', 'Python', 'Cloud Native'],
    'Details to be configured via Admin CMS.',
    'Architecture and implementation details are currently being finalized.',
    ARRAY[
        'System design and formal verification in progress',
        'Full case study to be published via Admin CMS'
    ],
    'Architecture diagram and pipeline details will appear once published through the CMS.',
    ARRAY[
        'Record initialized in database. Additional technical specifics will sync directly from the Admin dashboard.'
    ],
    ARRAY[
        'Initial research & system design milestone active'
    ],
    'https://github.com/AlgoSculptor629',
    '',
    '2025',
    4,
    true
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    short_description = EXCLUDED.short_description,
    full_description = EXCLUDED.full_description,
    status = EXCLUDED.status,
    technologies = EXCLUDED.technologies,
    problem = EXCLUDED.problem,
    solution = EXCLUDED.solution,
    features = EXCLUDED.features,
    architecture = EXCLUDED.architecture,
    engineering_decisions = EXCLUDED.engineering_decisions,
    metrics = EXCLUDED.metrics,
    order_index = EXCLUDED.order_index;

-- 3. Semesters
INSERT INTO public.semesters (id, sem_number, spi, academic_year, courses, highlights, order_index) VALUES
('sem-1', 1, 8.59, '2022 - 2023', ARRAY['Engineering Mathematics I', 'Basic Electrical Engineering', 'Engineering Graphics', 'Environmental Science', 'Communication Skills'], 'Strong foundational performance in analytical mathematics and engineering principles.', 1),
('sem-2', 2, 8.65, '2022 - 2023', ARRAY['Programming for Problem Solving (C)', 'Engineering Mathematics II', 'Basic Electronics', 'Engineering Physics', 'Workshop Practice'], 'Mastered structured procedural programming in C, pointers, memory allocation, and algorithmic basics.', 2),
('sem-3', 3, 9.50, '2023 - 2024', ARRAY['Data Structures & Algorithms', 'Database Management Systems', 'Digital Fundamentals', 'Object-Oriented Programming (C++/Java)', 'Probability & Statistics'], 'Accelerated academic trajectory to 9.50 SPI. Implemented core trees, graphs, sorting algorithms, and relational normalization.', 3),
('sem-4', 4, 9.85, '2023 - 2024', ARRAY['Operating Systems', 'Computer Networks', 'Design & Analysis of Algorithms', 'Python for Data Science', 'System Software', 'Microprocessor & Interfacing'], 'Achieved peak academic milestone of 9.85 SPI. Deep exploration into kernel scheduling, TCP/IP protocol stack, algorithmic complexity, and ML pipelines.', 4)
ON CONFLICT (id) DO UPDATE SET spi = EXCLUDED.spi, courses = EXCLUDED.courses, highlights = EXCLUDED.highlights;

-- 4. Skills
INSERT INTO public.skills (id, category, name, highlight, order_index) VALUES
('sk-1', 'Languages', 'Python', true, 1),
('sk-2', 'Languages', 'Java', true, 2),
('sk-3', 'Languages', 'C', false, 3),
('sk-4', 'Languages', 'SQL', true, 4),
('sk-5', 'Frontend', 'React.js', true, 1),
('sk-6', 'Frontend', 'HTML5 / CSS3', false, 2),
('sk-7', 'Frontend', 'JavaScript / TypeScript', true, 3),
('sk-8', 'Frontend', 'Responsive UI & Recharts', false, 4),
('sk-9', 'Backend / APIs', 'FastAPI', true, 1),
('sk-10', 'Backend / APIs', 'Django', true, 2),
('sk-11', 'Backend / APIs', 'REST API Design', true, 3),
('sk-12', 'Backend / APIs', 'Asynchronous Pipelines', false, 4),
('sk-13', 'AI / ML', 'PyTorch', true, 1),
('sk-14', 'AI / ML', 'NumPy & Pandas', true, 2),
('sk-15', 'AI / ML', 'Gemini API & LLMs', true, 3),
('sk-16', 'AI / ML', 'NLP Fundamentals', false, 4),
('sk-17', 'AI / ML', 'Deep Learning Architectures', false, 5),
('sk-18', 'Database', 'MySQL', true, 1),
('sk-19', 'Database', 'SQLite', false, 2),
('sk-20', 'Database', 'PostgreSQL & Supabase', true, 3),
('sk-21', 'Tools & Platforms', 'Git & GitHub', true, 1),
('sk-22', 'Tools & Platforms', 'VS Code', false, 2),
('sk-23', 'Tools & Platforms', 'LeetCode (Algorithmic Problem Solving)', true, 3)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, highlight = EXCLUDED.highlight, category = EXCLUDED.category;

-- 5. Certifications
INSERT INTO public.certifications (id, title, issuer, issue_year, credential_url, skills_covered, order_index) VALUES
('cert-1', 'Programming in C++ with Object Oriented Concepts', 'NPTEL, IIT Kharagpur', '2024', 'https://nptel.ac.in/', ARRAY['OOP Architecture', 'C++ STL', 'Memory Management', 'Templates & Polymorphism'], 1),
('cert-2', 'Database Management Systems', 'NPTEL, IIT Madras', '2024', 'https://nptel.ac.in/', ARRAY['Relational Algebra', 'SQL Optimization', 'Transaction Concurrency & ACID', 'Indexing & Normalization'], 2),
('cert-3', 'Python (Basic) Certified', 'HackerRank', '2024', 'https://www.hackerrank.com/', ARRAY['Data Structures', 'Dynamic Typing', 'Functional Programming', 'Algorithms'], 3),
('cert-4', 'AI/ML Foundations Track', 'Infosys Springboard', '2024', 'https://infyspringboard.onwingspan.com/', ARRAY['Intro to AI & ML', 'Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Data Science'], 4)
ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, issuer = EXCLUDED.issuer, skills_covered = EXCLUDED.skills_covered;

-- 6. Leadership
INSERT INTO public.leadership (id, role, organization, description, impact_stats, order_index) VALUES
('lead-1', 'NSS Volunteer', 'National Service Scheme (NSS), Laxmi Institute of Technology', 'Organized grassroots digital literacy campaigns and educational street plays focusing on cyber hygiene and digital safety for local communities.', '200+ direct beneficiaries reached across regional awareness drives', 1)
ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, description = EXCLUDED.description, impact_stats = EXCLUDED.impact_stats;

-- 7. Current Status
INSERT INTO public.current_status (id, category, title, description, tag, order_index, is_active) VALUES
('curr-1', 'building', 'Jarvis AI Multi-Agent Desktop Ecosystem', 'Engineering autonomous sub-agents with local speech synthesis, dynamic NLP dispatching, and system automation routines.', 'Active Engineering', 1, true),
('curr-2', 'learning', 'Advanced PyTorch & Distributed LLM Fine-Tuning', 'Studying transformer attention mechanics, Quantized LoRA (QLoRA), and retrieval-augmented generation architectures.', 'AI / ML Deep Dive', 2, true),
('curr-3', 'exploring', 'Project Aegis Architecture & Cloud Systems', 'Formulating low-latency microservice architectures and edge AI inference workflows.', 'Systems Design', 3, true),
('curr-4', 'targeting', 'Summer 2025/2026 Engineering Internships', 'Actively interviewing for AI/ML Intern, Full-Stack Developer Intern, and Software Engineering Intern opportunities.', 'Open for Hiring', 4, true)
ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, is_active = EXCLUDED.is_active;

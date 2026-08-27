import {
  Profile,
  Project,
  Semester,
  Skill,
  Certification,
  Leadership,
  CurrentStatusItem,
  SiteSettings
} from '@/types';

export const INITIAL_PROFILE: Profile = {
  name: "Aryan Kushwaha",
  positioning: "CSE Student × AI/ML × Full-Stack Developer",
  tagline: "Building intelligent systems and shipping them as real products.",
  location: "Vapi, Gujarat, India",
  email: "svgaryankushwaha9737@gmail.com",
  phone: "+91 90540 31862",
  linkedin_url: "https://www.linkedin.com/in/aryan-kushwa-tech/",
  github_url: "https://github.com/AlgoSculptor629",
  expected_graduation: "May 2028",
  college: "Laxmi Institute of Technology, Vapi",
  degree: "B.E. Computer Science & Engineering",
  target_roles: [
    "AI/ML Intern",
    "Full-Stack Developer Intern",
    "Software Engineering Intern"
  ],
  resume_url: "/resume",
  bio: "Computer Science & Engineering undergraduate at Laxmi Institute of Technology with a strong 9.85 SPI academic record and a passionate focus on artificial intelligence, multi-agent systems, and scalable full-stack engineering."
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "AI Study Sculptor",
    slug: "ai-study-sculptor",
    short_description: "AI-powered exam scheduling platform that generates syllabus-aware study timetables with real-time adaptive progress tracking.",
    full_description: "An intelligent study orchestration platform designed to eliminate planning friction for university exams. AI Study Sculptor parses academic syllabi, dynamically allocates study blocks based on topic complexity and time-to-exam, and integrates an LLM-powered mock interview module for automated real-time feedback.",
    status: "completed",
    featured: true,
    category: "AI & Full-Stack Application",
    technologies: ["Python", "React.js", "RESTful APIs", "YouTube Data API", "LLM Integration", "CSS3"],
    problem: "University students struggle with syllabus coverage, unstructured study schedules, and lack of real-time conceptual validation prior to examinations.",
    solution: "Engineered an automated syllabus-aware timetable generation engine coupled with dynamic schedule adjustments, curated YouTube learning resources, and an interactive LLM mock test interface.",
    features: [
      "Syllabus-aware automated study timetable generation",
      "Dynamic schedule adjustments based on student daily progress",
      "YouTube Data API integration for targeted video recommendations",
      "LLM-powered mock interview module with automated scoring & feedback",
      "Responsive React.js dashboard with progress analytics"
    ],
    architecture: "React UI → RESTful API Gateway → Python Scheduling Core & LLM Evaluation Layer → YouTube API Service → State & Schedule Store",
    engineering_decisions: [
      "Decoupled timetable generation algorithm from the UI via RESTful API endpoints for asynchronous processing.",
      "Integrated YouTube Data API with token-caching to recommend precise lecture clips for unmastered syllabus topics.",
      "Engineered structured LLM prompt pipelines to generate consistent JSON-formatted mock interview evaluations."
    ],
    metrics: [
      "Reduced planning time by 80% for 50+ beta users",
      "99.4% reliable schedule generation across diverse syllabi",
      "Sub-second client-side timetable recalculations"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 1,
    published: true,
    date: "2024"
  },
  {
    id: "proj-2",
    title: "Smart Store Navigator",
    slug: "smart-store-navigator",
    short_description: "Full-stack supermarket navigation concept combining AI-driven product discovery with real-time aisle mapping and analytics.",
    full_description: "A comprehensive retail navigation system bridging physical retail floor plans with intelligent digital routing. Smart Store Navigator enables real-time product discovery, interactive dynamic aisle route suggestions, and visual analytics dashboards for store footfall and inventory management.",
    status: "completed",
    featured: true,
    category: "Full-Stack & Systems",
    technologies: ["React.js", "Recharts", "REST APIs", "AI Product Discovery", "Interactive Mapping", "CSS3"],
    problem: "Shoppers waste significant time locating niche items across expansive store aisles, while supermarket managers lack visual telemetry on foot traffic bottlenecks and inventory heatmaps.",
    solution: "Architected a dual-sided web platform featuring dynamic 2D aisle routing for shoppers and an administrative analytics cockpit powered by Recharts for traffic patterns and competitor analysis.",
    features: [
      "AI-driven product discovery and real-time multi-aisle search",
      "Dynamic route suggestions minimizing in-store transit time",
      "Category-based filtering and instant stock availability status",
      "Recharts analytics dashboards tracking store footfall and traffic patterns",
      "Inventory trend visualizations and market competitor analysis views"
    ],
    architecture: "React Client & Interactive Map → Route Optimization & Search Engine → Analytics Pipeline → Recharts Visualization Suite",
    engineering_decisions: [
      "Constructed a topological graph model of store aisles to compute shortest pedestrian path between multiple shopping list items.",
      "Utilized optimized SVG coordinate mapping in React for smooth aisle highlighting without third-party heavy GIS dependencies.",
      "Integrated Recharts visual widgets to stream footfall density and inventory velocity metrics."
    ],
    metrics: [
      "Full supermarket floor plan mapping with multi-point route calculation",
      "Instant real-time search across hundreds of SKU categories",
      "Comprehensive footfall & inventory analytics dashboards"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 2,
    published: true,
    date: "2024"
  },
  {
    id: "proj-3",
    title: "Jarvis — AI Desktop Assistant",
    slug: "jarvis-ai-desktop-assistant",
    short_description: "Voice-controlled desktop assistant utilizing a modular multi-agent architecture to execute complex OS tasks via natural language.",
    full_description: "An advanced desktop automation environment powered by autonomous cooperating agents. Jarvis translates natural voice commands into verified system actions, web browsing tasks, temporal scheduling, and structured knowledge queries.",
    status: "in_progress",
    featured: true,
    category: "AI & Multi-Agent Systems",
    technologies: ["Python", "Multi-Agent Architecture", "Speech Recognition", "System Automation", "LLM APIs"],
    problem: "Traditional desktop voice assistants are monolithic, brittle, and incapable of delegating specialized tasks across distinct system and web domains.",
    solution: "Designed a decentralized multi-agent system where a central dispatcher parses user intent and routes execution to specialized sub-agents: WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, and AIAgent.",
    features: [
      "Multi-Agent Execution Pipeline (Web, System, Time, Knowledge, AI)",
      "Real-time voice command capture and NLP intent classification",
      "Automated web search, article summarization, and browser control",
      "Local system automation (file operations, application control, volume, power)",
      "Time orchestration and intelligent reminders"
    ],
    architecture: "Voice Input → Speech-to-Text → Multi-Agent Dispatcher ⇄ [WebAgent | SystemAgent | TimeAgent | KnowledgeAgent | AIAgent] → OS / Web Execution → Audio / Visual Feedback",
    engineering_decisions: [
      "Adopted an isolated agent contract model where each agent handles its own error boundaries and recovery without crashing the core dispatcher.",
      "Engineered prompt-driven semantic routing to minimize LLM token overhead during system-level commands.",
      "Employed asynchronous event loops to maintain real-time voice responsiveness during background sub-agent execution."
    ],
    metrics: [
      "5 Specialized Autonomous Sub-Agents operational",
      "Zero-latency dispatch for local OS commands",
      "Multi-step automated web task execution pipeline"
    ],
    github_url: "https://github.com/AlgoSculptor629/jarvis-aidesktop-assistant",
    demo_url: "",
    order_index: 3,
    published: true,
    date: "2024 - Present"
  },
  {
    id: "proj-4",
    title: "Aegis",
    slug: "aegis",
    short_description: "Next-generation engineering initiative currently in architecture and research phase.",
    full_description: "Project Aegis is an active engineering and research initiative by Aryan Kushwaha. System specifications, technology choices, and architectural documentation are actively being curated and will be published via the Admin CMS upon validation.",
    status: "planned",
    featured: true,
    category: "AI / Systems Engineering",
    technologies: ["AI/ML", "Systems Architecture", "Python", "Cloud Native"],
    problem: "Details to be configured via Admin CMS.",
    solution: "Architecture and implementation details are currently being finalized.",
    features: [
      "System design and formal verification in progress",
      "Full case study to be published via Admin CMS"
    ],
    architecture: "Architecture diagram and pipeline details will appear once published through the CMS.",
    engineering_decisions: [
      "Record initialized in database. Additional technical specifics will sync directly from the Admin dashboard."
    ],
    metrics: [
      "Initial research & system design milestone active"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 4,
    published: true,
    date: "2025"
  }
];

export const INITIAL_SEMESTERS: Semester[] = [
  {
    id: "sem-1",
    sem_number: 1,
    spi: 8.59,
    academic_year: "2022 - 2023",
    courses: ["Engineering Mathematics I", "Basic Electrical Engineering", "Engineering Graphics", "Environmental Science", "Communication Skills"],
    highlights: "Strong foundational performance in analytical mathematics and engineering principles.",
    order_index: 1
  },
  {
    id: "sem-2",
    sem_number: 2,
    spi: 8.65,
    academic_year: "2022 - 2023",
    courses: ["Programming for Problem Solving (C)", "Engineering Mathematics II", "Basic Electronics", "Engineering Physics", "Workshop Practice"],
    highlights: "Mastered structured procedural programming in C, pointers, memory allocation, and algorithmic basics.",
    order_index: 2
  },
  {
    id: "sem-3",
    sem_number: 3,
    spi: 9.50,
    academic_year: "2023 - 2024",
    courses: ["Data Structures & Algorithms", "Database Management Systems", "Digital Fundamentals", "Object-Oriented Programming (C++/Java)", "Probability & Statistics"],
    highlights: "Accelerated academic trajectory to 9.50 SPI. Implemented core trees, graphs, sorting algorithms, and relational normalization.",
    order_index: 3
  },
  {
    id: "sem-4",
    sem_number: 4,
    spi: 9.85,
    academic_year: "2023 - 2024",
    courses: ["Operating Systems", "Computer Networks", "Design & Analysis of Algorithms", "Python for Data Science", "System Software", "Microprocessor & Interfacing"],
    highlights: "Achieved peak academic milestone of 9.85 SPI. Deep exploration into kernel scheduling, TCP/IP protocol stack, algorithmic complexity, and ML pipelines.",
    order_index: 4
  }
];

export const INITIAL_SKILLS: Skill[] = [
  // Languages
  { id: "sk-1", category: "Languages", name: "Python", highlight: true, order_index: 1 },
  { id: "sk-2", category: "Languages", name: "Java", highlight: true, order_index: 2 },
  { id: "sk-3", category: "Languages", name: "C", highlight: false, order_index: 3 },
  { id: "sk-4", category: "Languages", name: "SQL", highlight: true, order_index: 4 },
  
  // Frontend
  { id: "sk-5", category: "Frontend", name: "React.js", highlight: true, order_index: 1 },
  { id: "sk-6", category: "Frontend", name: "HTML5 / CSS3", highlight: false, order_index: 2 },
  { id: "sk-7", category: "Frontend", name: "JavaScript / TypeScript", highlight: true, order_index: 3 },
  { id: "sk-8", category: "Frontend", name: "Responsive UI & Recharts", highlight: false, order_index: 4 },

  // Backend / APIs
  { id: "sk-9", category: "Backend / APIs", name: "FastAPI", highlight: true, order_index: 1 },
  { id: "sk-10", category: "Backend / APIs", name: "Django", highlight: true, order_index: 2 },
  { id: "sk-11", category: "Backend / APIs", name: "REST API Design", highlight: true, order_index: 3 },
  { id: "sk-12", category: "Backend / APIs", name: "Asynchronous Pipelines", highlight: false, order_index: 4 },

  // AI / ML
  { id: "sk-13", category: "AI / ML", name: "PyTorch", highlight: true, order_index: 1 },
  { id: "sk-14", category: "AI / ML", name: "NumPy & Pandas", highlight: true, order_index: 2 },
  { id: "sk-15", category: "AI / ML", name: "Gemini API & LLMs", highlight: true, order_index: 3 },
  { id: "sk-16", category: "AI / ML", name: "NLP Fundamentals", highlight: false, order_index: 4 },
  { id: "sk-17", category: "AI / ML", name: "Deep Learning Architectures", highlight: false, order_index: 5 },

  // Database
  { id: "sk-18", category: "Database", name: "MySQL", highlight: true, order_index: 1 },
  { id: "sk-19", category: "Database", name: "SQLite", highlight: false, order_index: 2 },
  { id: "sk-20", category: "Database", name: "PostgreSQL & Supabase", highlight: true, order_index: 3 },

  // Tools & Platforms
  { id: "sk-21", category: "Tools & Platforms", name: "Git & GitHub", highlight: true, order_index: 1 },
  { id: "sk-22", category: "Tools & Platforms", name: "VS Code", highlight: false, order_index: 2 },
  { id: "sk-23", category: "Tools & Platforms", name: "LeetCode (Algorithmic Problem Solving)", highlight: true, order_index: 3 }
];

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Programming in C++ with Object Oriented Concepts",
    issuer: "NPTEL, IIT Kharagpur",
    issue_year: "2024",
    credential_url: "https://nptel.ac.in/",
    skills_covered: ["OOP Architecture", "C++ STL", "Memory Management", "Templates & Polymorphism"],
    order_index: 1
  },
  {
    id: "cert-2",
    title: "Database Management Systems",
    issuer: "NPTEL, IIT Madras",
    issue_year: "2024",
    credential_url: "https://nptel.ac.in/",
    skills_covered: ["Relational Algebra", "SQL Optimization", "Transaction Concurrency & ACID", "Indexing & Normalization"],
    order_index: 2
  },
  {
    id: "cert-3",
    title: "Python (Basic) Certified",
    issuer: "HackerRank",
    issue_year: "2024",
    credential_url: "https://www.hackerrank.com/",
    skills_covered: ["Data Structures", "Dynamic Typing", "Functional Programming", "Algorithms"],
    order_index: 3
  },
  {
    id: "cert-4",
    title: "AI/ML Foundations Track",
    issuer: "Infosys Springboard",
    issue_year: "2024",
    credential_url: "https://infyspringboard.onwingspan.com/",
    skills_covered: ["Intro to AI & ML", "Deep Learning", "Natural Language Processing", "Computer Vision", "Data Science"],
    order_index: 4
  }
];

export const INITIAL_LEADERSHIP: Leadership[] = [
  {
    id: "lead-1",
    role: "NSS Volunteer",
    organization: "National Service Scheme (NSS), Laxmi Institute of Technology",
    description: "Organized grassroots digital literacy campaigns and educational street plays focusing on cyber hygiene and digital safety for local communities.",
    impact_stats: "200+ direct beneficiaries reached across regional awareness drives",
    order_index: 1
  }
];

export const INITIAL_CURRENT_STATUS: CurrentStatusItem[] = [
  {
    id: "curr-1",
    category: "building",
    title: "Jarvis AI Multi-Agent Desktop Ecosystem",
    description: "Engineering autonomous sub-agents with local speech synthesis, dynamic NLP dispatching, and system automation routines.",
    tag: "Active Engineering",
    order_index: 1,
    is_active: true
  },
  {
    id: "curr-2",
    category: "learning",
    title: "Advanced PyTorch & Distributed LLM Fine-Tuning",
    description: "Studying transformer attention mechanics, Quantized LoRA (QLoRA), and retrieval-augmented generation architectures.",
    tag: "AI / ML Deep Dive",
    order_index: 2,
    is_active: true
  },
  {
    id: "curr-3",
    category: "exploring",
    title: "Project Aegis Architecture & Cloud Systems",
    description: "Formulating low-latency microservice architectures and edge AI inference workflows.",
    tag: "Systems Design",
    order_index: 3,
    is_active: true
  },
  {
    id: "curr-4",
    category: "targeting",
    title: "Summer 2025/2026 Engineering Internships",
    description: "Actively interviewing for AI/ML Intern, Full-Stack Developer Intern, and Software Engineering Intern opportunities.",
    tag: "Open for Hiring",
    order_index: 4,
    is_active: true
  }
];

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  hero_title_prefix: "ARYAN KUSHWAHA",
  hero_name: "Aryan Kushwaha",
  hero_subtitle: "CSE × AI/ML × FULL-STACK",
  hero_tagline: "Building intelligent systems and shipping them as real products.",
  availability_status: "Available for Summer 2025/2026 Internships",
  show_academic_graph: true,
  show_ai_assistant: true,
  show_engineering_section: true
};

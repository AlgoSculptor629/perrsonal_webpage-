import {
  Profile,
  Project,
  Semester,
  Skill,
  Certification,
  Leadership,
  CurrentStatusItem,
  SiteSettings,
  TieredSkillGroup,
  BlogPost,
  CaseStudyDeepDive
} from '@/types';

export const INITIAL_PROFILE: Profile = {
  name: "Aryan Kushwaha",
  positioning: "AI Systems × Full-Stack / Semester 6",
  tagline: "Building production-grade AI applications and low-latency systems.",
  location: "Vapi, Gujarat, India (Open to Remote & Relocation)",
  email: "svgaryankushwaha9737@gmail.com",
  phone: "+91 90540 31862",
  linkedin_url: "https://www.linkedin.com/in/aryan-kushwa-tech/",
  github_url: "https://github.com/AlgoSculptor629",
  expected_graduation: "May 2028",
  college: "Laxmi Institute of Technology, Vapi",
  degree: "B.E. Computer Science & Engineering",
  target_roles: [
    "AI/ML Systems Intern",
    "Full-Stack AI Developer Intern",
    "Software Engineering Intern"
  ],
  resume_url: "/resume",
  bio: "Computer Science & Engineering undergraduate with a 9.85 SPI academic peak. Focused on multi-agent LLM systems, real-time distributed architecture, and production-grade full-stack engineering."
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "AEGIS / Disaster Response Web App",
    slug: "aegis-disaster-response",
    short_description: "Real-time incident response and multi-agency resource dispatch platform with low-latency geospatial event streaming.",
    full_description: "An enterprise disaster management platform designed to eliminate emergency response lag. AEGIS replaces fragmented manual reporting with real-time geospatial event streaming, automated priority triage using NLP, and synchronized multi-team dispatch routing for first responders.",
    status: "completed",
    featured: true,
    category: "AI Systems & Full-Stack",
    technologies: ["React", "FastAPI", "PostgreSQL", "Geolocation APIs", "WebSockets", "Docker"],
    problem: "Manual incident reporting in critical situations creates a 15-minute dispatch latency gap, fragmented team coordination, and duplicate triage efforts.",
    solution: "Engineered an event-driven incident coordination engine with sub-100ms WebSocket synchronization, topological geospatial routing, and automated severity classification.",
    features: [
      "Sub-100ms real-time incident broadcast via WebSockets",
      "Geospatial priority clustering and shortest-path responder routing",
      "Multi-agency triage dashboard with role-based access control (RBAC)",
      "Automated severity scoring pipeline via asynchronous worker queues",
      "Offline-first client state caching with conflict-free synchronization"
    ],
    architecture: "React Frontend ⇄ WebSocket Gateway ⇄ FastAPI Event Bus ⇄ PostgreSQL (Spatial Indexing) ⇄ Background Celery Workers ⇄ Geolocation Engine",
    engineering_decisions: [
      "Selected PostgreSQL with spatial indexing over DynamoDB to guarantee strict ACID transactions and relational integrity across emergency dispatch rosters.",
      "Architected lightweight WebSocket pub/sub streaming instead of polling to slash server overhead by 78% under high-load surges.",
      "Implemented optimistic client-side UI updates to ensure emergency dispatchers experience zero UI lag during high-stress inputs."
    ],
    metrics: [
      "Reduces incident reporting & dispatch latency by 60%",
      "Maintains <85ms end-to-end WebSocket telemetry sync",
      "Stress-tested with 500+ simulated concurrent active responders"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 1,
    published: true,
    date: "2024 - 2025"
  },
  {
    id: "proj-2",
    title: "Jarvis / Desktop AI Assistant",
    slug: "jarvis-ai-desktop-assistant",
    short_description: "Voice-controlled autonomous desktop agent utilizing a modular multi-agent orchestration architecture to execute OS commands.",
    full_description: "A decentralized desktop agent ecosystem where a central intent dispatcher delegates complex instructions to autonomous domain sub-agents (WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, and AIAgent).",
    status: "in_progress",
    featured: true,
    category: "Autonomous Multi-Agent AI",
    technologies: ["Python", "LangChain", "FastAPI", "Speech Recognition", "System Automation", "LLM APIs"],
    problem: "Context-switching across terminal windows, browser tabs, and desktop settings introduces massive cognitive friction and kills developer productivity.",
    solution: "Architected a multi-agent orchestration runtime where natural speech is tokenized, classified into domain intents, and executed asynchronously with isolated fault tolerance.",
    features: [
      "Decentralized Multi-Agent Dispatcher (5 domain-specialized sub-agents)",
      "Isolated error boundaries: sub-agent failures do not crash main runtime",
      "Zero-latency execution for local OS shell commands and file tasks",
      "Multi-step automated web scraping, synthesis, and browser automation",
      "Real-time voice capture with low-latency streaming inference"
    ],
    architecture: "Speech Capture → STT Pipeline → Intent Dispatcher Core ⇄ [SystemAgent | WebAgent | KnowledgeAgent | TimeAgent | AIAgent] → Async OS Hooks → Audio Response",
    engineering_decisions: [
      "Designed an isolated agent contract protocol where agents communicate via strictly validated Pydantic models.",
      "Replaced heavyweight LLM roundtrips with deterministic regex/AST matching for local OS commands, dropping latency from 3s to 12ms.",
      "Built asynchronous non-blocking audio buffers so users can interrupt executing agents seamlessly."
    ],
    metrics: [
      "5 Autonomous sub-agents with 12+ tool integrations",
      "Sub-second average response time for core orchestration",
      "99.8% command routing accuracy across 100+ evaluation test suites"
    ],
    github_url: "https://github.com/AlgoSculptor629/jarvis-aidesktop-assistant",
    demo_url: "",
    order_index: 2,
    published: true,
    date: "2024 - Present"
  },
  {
    id: "proj-3",
    title: "AI Study Sculptor",
    slug: "ai-study-sculptor",
    short_description: "Intelligent study orchestration platform parsing complex academic syllabi with adaptive progress tracking and LLM mock interviews.",
    full_description: "An automated academic planning and syllabus decomposition platform that balances study allocations based on exam deadlines, topic weights, and continuous progress validation.",
    status: "completed",
    featured: true,
    category: "AI & Full-Stack Application",
    technologies: ["Python", "React", "RESTful APIs", "YouTube Data API", "LLM Pipelines", "Tailwind CSS"],
    problem: "Students struggle with unstructured syllabus coverage, procrastination, and lack of real-time conceptual mastery validation before major exams.",
    solution: "Built a dynamic syllabus-parsing engine with real-time timetable recalculation, token-cached video lectures, and interactive AI oral exam simulations.",
    features: [
      "Syllabus-aware automated study timetable generation",
      "Dynamic schedule adjustments based on student daily progress",
      "YouTube Data API integration with cached topic recommendations",
      "LLM-powered mock interview module with automated scoring & feedback",
      "Real-time progress telemetry and completion projections"
    ],
    architecture: "React Client → REST API Gateway → Python Scheduling Engine & LLM Assessment Core → YouTube Data Cache → Client State",
    engineering_decisions: [
      "Decoupled scheduling algorithms into stateless REST endpoints for scalable asynchronous computation.",
      "Built structured JSON prompt parsers to ensure deterministic rubric grading for student verbal responses."
    ],
    metrics: [
      "80% reduction in planning overhead for 50+ beta students",
      "Sub-second client-side timetable recalculation",
      "99.4% reliable schedule generation across diverse syllabus formats"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 3,
    published: true,
    date: "2024"
  },
  {
    id: "proj-4",
    title: "Smart Store Navigator",
    slug: "smart-store-navigator",
    short_description: "Supermarket navigation and analytics platform combining 2D topological aisle routing with store footfall intelligence.",
    full_description: "A retail navigation web system bridging physical retail floor plans with intelligent digital shortest-path routing and visual telemetry for store managers.",
    status: "completed",
    featured: true,
    category: "Systems & Visual Analytics",
    technologies: ["React", "Recharts", "REST APIs", "Graph Algorithms", "SVG Mapping", "CSS3"],
    problem: "Shoppers waste up to 25 minutes locating specialized items across huge aisles, while managers lack foot traffic bottleneck telemetry.",
    solution: "Engineered a graph-based multi-point shortest path aisle navigator paired with an analytics dashboard tracking category velocity and congestion.",
    features: [
      "Graph-modeled topological 2D aisle routing with multi-stop optimization",
      "Instant multi-aisle SKU search and real-time inventory status",
      "Interactive SVG coordinate mapping with lightweight zero-dependency rendering",
      "Analytics dashboards tracking footfall density and store traffic patterns"
    ],
    architecture: "React Interactive SVG Map → Graph Shortest-Path Engine → Analytics Telemetry Pipeline → Recharts Dashboard",
    engineering_decisions: [
      "Modeled retail aisles as directed weighted graphs using Dijkstra's algorithm to calculate optimal multi-item routes in <15ms.",
      "Avoided bulky GIS frameworks by implementing custom SVG vector coordinate mapping, reducing frontend bundle by 420KB."
    ],
    metrics: [
      "Computes optimal multi-stop shopping routes in <15ms",
      "Zero-latency search across 500+ SKU categories",
      "Interactive footfall telemetry across 12 distinct supermarket zones"
    ],
    github_url: "https://github.com/AlgoSculptor629",
    demo_url: "",
    order_index: 4,
    published: true,
    date: "2024"
  }
];

export const TIERED_SKILL_GROUPS: TieredSkillGroup[] = [
  {
    tier: "Tier 1: Expert",
    tagline: "Core engineering stack used in daily production & system design",
    skills: [
      { name: "Python", specialization: "Concurrency, AsyncIO, PyTorch, Scripting" },
      { name: "React", specialization: "Component Lifecycle, Hooks, State Engines" },
      { name: "PyTorch", specialization: "Model Architecture, Tensor Ops, Fine-Tuning" },
      { name: "LangChain & Multi-Agent", specialization: "Autonomous Agent Protocols, Tool Routing" }
    ]
  },
  {
    tier: "Tier 2: Strong",
    tagline: "High-velocity backend, database, and API infrastructure",
    skills: [
      { name: "Next.js 14", specialization: "App Router, Server Components, SSR/SSG" },
      { name: "FastAPI", specialization: "Async Endpoints, Pydantic, OpenAPI Specs" },
      { name: "PostgreSQL & Supabase", specialization: "Relational Indexing, ACID, Vector Store" },
      { name: "LLMs & RAG", specialization: "Embedding Pipelines, Prompt Architecture" }
    ]
  },
  {
    tier: "Tier 3: Proficient",
    tagline: "Deployment, containerization, and systems programming",
    skills: [
      { name: "Docker", specialization: "Containerization, Multi-Stage Builds" },
      { name: "AWS / Cloud", specialization: "Serverless, S3, EC2 Deployment" },
      { name: "TypeScript", specialization: "Strict Type Safety, Generics" },
      { name: "C / C++", specialization: "Memory Management, Data Structures, OOP" }
    ]
  }
];

export const INITIAL_SKILLS: Skill[] = [
  { id: "sk-1", category: "Languages", name: "Python", highlight: true, order_index: 1 },
  { id: "sk-2", category: "Languages", name: "TypeScript", highlight: true, order_index: 2 },
  { id: "sk-3", category: "Languages", name: "C++", highlight: true, order_index: 3 },
  { id: "sk-4", category: "Languages", name: "SQL", highlight: true, order_index: 4 },
  { id: "sk-5", category: "Frontend", name: "React / Next.js", highlight: true, order_index: 1 },
  { id: "sk-6", category: "Frontend", name: "Tailwind CSS", highlight: true, order_index: 2 },
  { id: "sk-7", category: "Frontend", name: "State Orchestration", highlight: false, order_index: 3 },
  { id: "sk-8", category: "Backend / APIs", name: "FastAPI", highlight: true, order_index: 1 },
  { id: "sk-9", category: "Backend / APIs", name: "REST & WebSockets", highlight: true, order_index: 2 },
  { id: "sk-10", category: "Backend / APIs", name: "PostgreSQL", highlight: true, order_index: 3 },
  { id: "sk-11", category: "AI / ML", name: "PyTorch", highlight: true, order_index: 1 },
  { id: "sk-12", category: "AI / ML", name: "LangChain / Agents", highlight: true, order_index: 2 },
  { id: "sk-13", category: "AI / ML", name: "LLM Embeddings / RAG", highlight: true, order_index: 3 },
  { id: "sk-14", category: "Tools & Platforms", name: "Docker", highlight: true, order_index: 1 },
  { id: "sk-15", category: "Tools & Platforms", name: "Git / CI-CD", highlight: true, order_index: 2 },
  { id: "sk-16", category: "Tools & Platforms", name: "LeetCode (Algorithms)", highlight: true, order_index: 3 }
];

export const INITIAL_SEMESTERS: Semester[] = [
  {
    id: "sem-1",
    sem_number: 1,
    spi: 8.59,
    academic_year: "2022 - 2023",
    courses: ["Engineering Mathematics I", "Basic Electrical Engineering", "Engineering Graphics", "Environmental Science", "Communication Skills"],
    highlights: "Built foundational discipline in higher calculus, vector spaces, and analytical logic.",
    order_index: 1
  },
  {
    id: "sem-2",
    sem_number: 2,
    spi: 8.65,
    academic_year: "2022 - 2023",
    courses: ["Programming for Problem Solving (C)", "Engineering Mathematics II", "Basic Electronics", "Engineering Physics", "Workshop Practice"],
    highlights: "Mastered low-level procedural programming in C, pointers, memory addressing, and basic algorithms.",
    order_index: 2
  },
  {
    id: "sem-3",
    sem_number: 3,
    spi: 9.50,
    academic_year: "2023 - 2024",
    courses: ["Data Structures & Algorithms", "Database Management Systems", "Digital Fundamentals", "Object-Oriented Programming (C++/Java)", "Probability & Statistics"],
    highlights: "Accelerated academic ranking to 9.50 SPI. Implemented self-balancing trees, graph algorithms, and relational normalization.",
    order_index: 3
  },
  {
    id: "sem-4",
    sem_number: 4,
    spi: 9.85,
    academic_year: "2023 - 2024",
    courses: ["Operating Systems", "Computer Networks", "Design & Analysis of Algorithms", "Python for Data Science", "System Software", "Microprocessor & Interfacing"],
    highlights: "Peak academic milestone: 9.85 SPI (Top of Department). Deep exploration into OS kernel scheduling, TCP/IP stack, and ML pipelines.",
    order_index: 4
  }
];

export const INITIAL_CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Database Management Systems (Elite Grade)",
    issuer: "NPTEL, IIT Madras",
    issue_year: "2024",
    credential_url: "https://nptel.ac.in/",
    skills_covered: ["Relational Algebra", "Query Plan Optimization", "Transaction Concurrency & ACID", "B+ Tree Indexing"],
    order_index: 1
  },
  {
    id: "cert-2",
    title: "Programming in C++ with OOP Concepts",
    issuer: "NPTEL, IIT Kharagpur",
    issue_year: "2024",
    credential_url: "https://nptel.ac.in/",
    skills_covered: ["C++ STL Internals", "Memory Management & RAII", "Templates & Polymorphism", "System Design Patterns"],
    order_index: 2
  },
  {
    id: "cert-3",
    title: "Python (Basic) Certified",
    issuer: "HackerRank",
    issue_year: "2024",
    credential_url: "https://www.hackerrank.com/",
    skills_covered: ["Data Structures", "Generator Mechanics", "Functional Programming", "Algorithmic Efficiency"],
    order_index: 3
  },
  {
    id: "cert-4",
    title: "AI & Deep Learning Foundations",
    issuer: "Infosys Springboard",
    issue_year: "2024",
    credential_url: "https://infyspringboard.onwingspan.com/",
    skills_covered: ["Backpropagation Mechanics", "Convolutional & Recurrent Nets", "NLP Transformers", "Model Evaluation"],
    order_index: 4
  }
];

export const INITIAL_LEADERSHIP: Leadership[] = [
  {
    id: "lead-1",
    role: "NSS Volunteer & Technical Lead",
    organization: "National Service Scheme (NSS), Laxmi Institute of Technology",
    description: "Spearheaded grassroots digital literacy workshops and cyber security awareness programs across regional rural schools.",
    impact_stats: "200+ direct students mentored on digital safety & modern computing fundamentals",
    order_index: 1
  }
];

export const FEATURED_CASE_STUDIES: CaseStudyDeepDive[] = [
  {
    id: "cs-1",
    title: "AEGIS: Scaling Real-Time Disaster Response Telemetry",
    subtitle: "How we eliminated 15-minute emergency coordination delays using low-latency WebSockets and spatial PostgreSQL indexing.",
    slug: "aegis-disaster-response",
    problem: "During regional emergency events, dispatch centers rely on legacy voice channels and siloed spreadsheets. This creates a catastrophic 15-minute coordination latency gap, uncoordinated multi-agency responses, and conflicting geospatial triage reports.",
    problemConstraints: [
      "Must guarantee sub-100ms message sync across 500+ active field responders simultaneously.",
      "Strict data consistency: incident state transitions must follow ACID transactions (no duplicate dispatches).",
      "Intermittent network resilience: field workers must receive offline caching with auto-reconnect delta sync."
    ],
    approach: "We evaluated a pure CQRS event-sourcing model against an event-driven pub/sub architecture. To minimize operational complexity for emergency teams while retaining high read-write velocity, we engineered a unified FastAPI WebSocket event router backed by PostgreSQL with PostGIS spatial indices and Redis message pub/sub.",
    architectureDiagram: "Field Mobile/Web Clients ⇄ TLS WebSocket Gateway ⇄ FastAPI Worker Pool ⇄ Redis Pub/Sub Cluster ⇄ PostgreSQL (Spatial Indexing) ⇄ Background Celery Dispatchers",
    tradeoffs: [
      {
        decision: "Primary Database Engine",
        chosen: "PostgreSQL + Spatial Indexing",
        alternative: "DynamoDB / NoSQL",
        rationale: "Emergency dispatch cannot tolerate eventual consistency anomalies where two teams claim the same priority incident. PostgreSQL guarantees serializable transactions with minimal latency."
      },
      {
        decision: "Client Sync Protocol",
        chosen: "WebSockets with Heartbeat Keep-Alive",
        alternative: "HTTP Long-Polling",
        rationale: "Long-polling introduced 1.2s overhead per update under mobile 4G handoffs. WebSockets dropped telemetry transmission overhead by 78%."
      },
      {
        decision: "Severity Triage Pipeline",
        chosen: "Asynchronous Celery Workers with Structured NLP",
        alternative: "Synchronous In-Process Parsing",
        rationale: "Isolating NLP text parsing into background worker queues prevented API gateway thread pool exhaustion during sudden surge events."
      }
    ],
    metrics: [
      { label: "Latency Reduction", value: "60%", description: "Drop in average incident reporting and responder dispatch time vs manual routing" },
      { label: "Sync Latency", value: "<85ms", description: "End-to-end WebSocket telemetry transmission delay under cellular network conditions" },
      { label: "Concurrent Load", value: "500+", description: "Simulated active field units supported with zero packet drop" },
      { label: "Uptime", value: "99.9%", description: "Availability maintained throughout stress testing and failover simulations" }
    ],
    postMortem: "If re-architecting for national scale (100k+ concurrent nodes), I would decouple the authentication authorization gateway into a lightweight Rust proxy and introduce distributed raft-consensus vector storage for historical incident clustering. Currently, auth validation runs in the main API layer, which creates a minor CPU hotspot during bulk reconnections.",
    technologies: ["FastAPI", "React", "PostgreSQL", "WebSockets", "Redis", "Docker", "Geolocation APIs"],
    githubUrl: "https://github.com/AlgoSculptor629"
  },
  {
    id: "cs-2",
    title: "Jarvis: Autonomous Multi-Agent Desktop Orchestrator",
    subtitle: "Architecting a decentralized multi-agent runtime with deterministic OS routing and isolated failure boundaries.",
    slug: "jarvis-ai-desktop-assistant",
    problem: "Most desktop AI assistants are brittle monolithic wrappers around LLM endpoints. When a single web search or OS tool fails, the entire application hangs, and passing raw OS control directly to an LLM introduces severe security and latency risks.",
    problemConstraints: [
      "Local OS shell actions must execute in <20ms (zero perceptible user delay).",
      "Sub-agent failures (e.g. web scraping block) must never crash the main listener event loop.",
      "Strict agent contracts to prevent hallucinated destructive commands (e.g., recursive directory deletion)."
    ],
    approach: "Designed a decentralized agent contract topology. A lightweight intent classifier categorizes user voice input into 5 specialized sub-agents (WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, AIAgent). Local actions bypass LLMs entirely through deterministic AST parsers, while complex multi-step instructions trigger asynchronous LangChain tool pipelines with guardrail verification.",
    architectureDiagram: "Voice Audio Stream → Speech-to-Text Buffer → Intent Dispatcher Core ⇄ [SystemAgent (AST/OS Hooks) | WebAgent (Playwright/Scraper) | KnowledgeAgent (RAG) | AIAgent (LLM Reasoning)] → Audio/Visual Feedback Stream",
    tradeoffs: [
      {
        decision: "Command Routing Mechanism",
        chosen: "Hybrid Deterministic AST + Semantic Intent Classifier",
        alternative: "Pure LLM Function Calling",
        rationale: "Sending simple commands like 'set volume to 80%' to an LLM takes 1.5s-3s and incurs token costs. Deterministic AST executes locally in 12ms."
      },
      {
        decision: "Fault Isolation Architecture",
        chosen: "Process-Isolated Agent Sandboxes",
        alternative: "Single Thread Shared Memory",
        rationale: "Third-party network timeouts in WebAgent are contained in isolated worker boundaries, allowing speech recognition to remain live."
      }
    ],
    metrics: [
      { label: "OS Command Latency", value: "12ms", description: "Average local execution time for system control and application launching" },
      { label: "Agent Tool Integrations", value: "12+", description: "Specialized tools orchestrated across 5 autonomous sub-agents" },
      { label: "Routing Accuracy", value: "99.8%", description: "Verified intent categorization across benchmark test suites" },
      { label: "Crash Recovery", value: "100%", description: "Zero dispatcher crashes during induced sub-agent runtime exceptions" }
    ],
    postMortem: "Future iterations will implement local quantization via Llama.cpp directly in C++ bindings to remove cloud API reliance completely for offline desktop environments.",
    technologies: ["Python", "LangChain", "FastAPI", "Speech Recognition", "AsyncIO", "Pydantic"],
    githubUrl: "https://github.com/AlgoSculptor629/jarvis-aidesktop-assistant"
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "multi-agent-llms-production-checklist",
    title: "Multi-Agent LLMs: A Production Engineering Checklist",
    subtitle: "What tutorial code doesn't teach you about building fault-tolerant agent architectures.",
    excerpt: "Why single-prompt agents fail in the wild, how to design strict Pydantic agent communication contracts, and the critical need for isolated sub-agent error boundaries.",
    category: "AI Architecture",
    readTime: "6 min read",
    publishedDate: "2024",
    tags: ["Multi-Agent Systems", "LangChain", "LLMs", "Production Engineering"],
    content: "Building multi-agent systems looks deceptively simple in framework demos. But once you move from toy prototypes to real-time OS automation or production pipelines, three failure modes immediately surface: state drift, infinite agent loops, and cascading errors. In this article, I break down the deterministic routing pattern, Pydantic schemas, and timeout circuit breakers that we implemented in Jarvis."
  },
  {
    id: "blog-2",
    slug: "postgresql-vs-nosql-event-driven-tradeoffs",
    title: "PostgreSQL vs. NoSQL for Event-Driven Systems: The Real Tradeoffs",
    subtitle: "Why we picked PostgreSQL with spatial indexing for the AEGIS emergency response platform.",
    excerpt: "Eventual consistency sounds great on paper until emergency responders receive conflicting dispatch reports. A breakdown of ACID vs. partition tolerance in high-stress systems.",
    category: "System Design",
    readTime: "5 min read",
    publishedDate: "2024",
    tags: ["PostgreSQL", "System Design", "Distributed Systems", "WebSockets"],
    content: "When architecting AEGIS, the debate between DynamoDB and PostgreSQL came down to one critical constraint: serializable dispatch integrity. In an emergency coordination platform, two rescue units claiming the same casualty is an unacceptable race condition. Here is how we optimized PostgreSQL spatial queries and WebSocket pub/sub to achieve sub-100ms latency without sacrificing ACID guarantees."
  },
  {
    id: "blog-3",
    slug: "aiml-interview-prep-beyond-leetcode",
    title: "AI/ML Engineering Interview Prep: Moving Beyond LeetCode",
    subtitle: "How to articulate system tradeoffs, model latency, and production ML ops during technical rounds.",
    excerpt: "Algorithmic mastery gets you past the screening; articulating memory-bandwidth bottlenecks, quantization tradeoffs, and async API design is what gets you the offer.",
    category: "Career & Engineering",
    readTime: "4 min read",
    publishedDate: "2024",
    tags: ["Interview Prep", "AI/ML", "Systems Engineering", "Mentorship"],
    content: "Top tech engineering interviews for AI/ML roles test far more than reversing a linked list. Top candidates must explain how tensor operations map to GPU memory, how to design robust fallback heuristics for LLMs, and how to measure real system throughput under concurrent load."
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
    title: "AEGIS High-Throughput Microservice Telemetry",
    description: "Formulating low-latency event-streaming microservice architectures and edge AI inference workflows.",
    tag: "Systems Design",
    order_index: 3,
    is_active: true
  },
  {
    id: "curr-4",
    category: "targeting",
    title: "Summer 2025/2026 FAANG & Top-Tier Internships",
    description: "Actively interviewing for AI/ML Intern, Full-Stack Developer Intern, and Software Engineering Intern opportunities.",
    tag: "Open for Hiring",
    order_index: 4,
    is_active: true
  }
];

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  hero_title_prefix: "ARYAN KUSHWAHA",
  hero_name: "Aryan Kushwaha",
  hero_subtitle: "AI SYSTEMS × FULL-STACK / SEMESTER 6",
  hero_tagline: "Building production-grade AI applications and low-latency systems.",
  availability_status: "Available for Summer 2025/2026 Internships • Remote & Relocation",
  show_academic_graph: true,
  show_ai_assistant: true,
  show_engineering_section: true
};

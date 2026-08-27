import {
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SEMESTERS,
  INITIAL_SKILLS,
  INITIAL_CERTIFICATIONS,
  INITIAL_LEADERSHIP,
  INITIAL_CURRENT_STATUS
} from './seed-data';

export const PORTFOLIO_KNOWLEDGE_BASE = {
  profile: INITIAL_PROFILE,
  projects: INITIAL_PROJECTS,
  semesters: INITIAL_SEMESTERS,
  skills: INITIAL_SKILLS,
  certifications: INITIAL_CERTIFICATIONS,
  leadership: INITIAL_LEADERSHIP,
  currentStatus: INITIAL_CURRENT_STATUS
};

export function queryPortfolioKnowledge(userPrompt: string): string {
  const query = userPrompt.toLowerCase();

  // 1. Projects queries
  if (query.includes('study sculptor') || query.includes('ai study') || query.includes('timetable') || query.includes('exam')) {
    const p = INITIAL_PROJECTS.find(proj => proj.slug === 'ai-study-sculptor')!;
    return `**AI Study Sculptor** (Status: **Completed**)\n\n` +
      `• **Overview**: ${p.full_description}\n` +
      `• **Verified Metrics**: ${p.metrics?.join(', ')}\n` +
      `• **Technologies**: ${p.technologies.join(', ')}\n` +
      `• **Architecture**: ${p.architecture}\n` +
      `• **Key Features**: ${p.features.join('; ')}\n` +
      `• **GitHub**: [View on GitHub](${p.github_url})`;
  }

  if (query.includes('store navigator') || query.includes('smart store') || query.includes('supermarket') || query.includes('aisle')) {
    const p = INITIAL_PROJECTS.find(proj => proj.slug === 'smart-store-navigator')!;
    return `**Smart Store Navigator** (Status: **Completed**)\n\n` +
      `• **Overview**: ${p.full_description}\n` +
      `• **Key Features**: ${p.features.join('; ')}\n` +
      `• **Technologies**: ${p.technologies.join(', ')}\n` +
      `• **Architecture**: ${p.architecture}\n` +
      `• **Analytics**: Integrated Recharts for store footfall, inventory velocity, and traffic patterns.\n` +
      `• **GitHub**: [View on GitHub](${p.github_url})`;
  }

  if (query.includes('jarvis') || query.includes('desktop assistant') || query.includes('voice assistant') || query.includes('agents') || query.includes('multi-agent')) {
    const p = INITIAL_PROJECTS.find(proj => proj.slug === 'jarvis-ai-desktop-assistant')!;
    return `**Jarvis — AI Desktop Assistant** (Status: **IN PROGRESS** ⚠️)\n\n` +
      `• **Overview**: ${p.full_description}\n` +
      `• **Architecture**: Multi-Agent system with 5 specialized sub-agents: **WebAgent**, **SystemAgent**, **TimeAgent**, **KnowledgeAgent**, and **AIAgent**.\n` +
      `• **Purpose**: Execute complex system and web operations through natural-language voice commands.\n` +
      `• **GitHub**: [View Repository](${p.github_url})`;
  }

  if (query.includes('aegis')) {
    return `**Project Aegis** (Status: **Planned / Active Research**)\n\n` +
      `• Project Aegis is an active engineering and research initiative by Aryan Kushwaha.\n` +
      `• Architectural blueprints and implementation details are currently being curated and will be published via the Admin CMS once validated.`;
  }

  if (query.includes('project') || query.includes('work') || query.includes('build')) {
    return `Aryan has engineered several verified systems:\n\n` +
      `1. **AI Study Sculptor** (Completed) - AI exam scheduler reducing planning time by 80% with YouTube API & LLM mock interviews.\n` +
      `2. **Smart Store Navigator** (Completed) - Supermarket navigation combining AI product discovery with real-time aisle mapping and Recharts telemetry.\n` +
      `3. **Jarvis** (IN PROGRESS) - Voice-controlled desktop assistant with a 5-agent architecture (WebAgent, SystemAgent, TimeAgent, KnowledgeAgent, AIAgent).\n` +
      `4. **Aegis** (Planned) - Next-generation systems project currently in research.\n\n` +
      `Plus, more AI systems and experiments are continuously being built.`;
  }

  // 2. Academic queries
  if (query.includes('academic') || query.includes('gpa') || query.includes('spi') || query.includes('cgpa') || query.includes('result') || query.includes('semester') || query.includes('college') || query.includes('education')) {
    return `**Academic Record at Laxmi Institute of Technology, Vapi**\n` +
      `• **Degree**: B.E. Computer Science & Engineering (Expected May 2028)\n` +
      `• **Academic Trajectory (Upward Progression)**:\n` +
      `  - Sem 1: **8.59 SPI**\n` +
      `  - Sem 2: **8.65 SPI**\n` +
      `  - Sem 3: **9.50 SPI**\n` +
      `  - Sem 4: **9.85 SPI** 🌟\n` +
      `• **Core Coursework**: DSA, Operating Systems, DBMS, Computer Networks, System Software, Microprocessor & Interfacing, Python for Data Science, Web Application Development, OOP, ADA, ML Fundamentals.`;
  }

  // 3. Skills & Technologies
  if (query.includes('skill') || query.includes('tech') || query.includes('language') || query.includes('stack') || query.includes('framework')) {
    return `**Aryan's Verified Technical Stack**:\n\n` +
      `• **Languages**: Python, Java, C, SQL\n` +
      `• **Frontend**: React.js, HTML5, CSS3, JavaScript/TypeScript, Recharts\n` +
      `• **Backend & APIs**: FastAPI, Django, REST API Design, Asynchronous Pipelines\n` +
      `• **AI & Machine Learning**: PyTorch, NumPy, Pandas, Gemini API / LLM Integration, NLP & Deep Learning Fundamentals\n` +
      `• **Databases**: PostgreSQL, Supabase, MySQL, SQLite\n` +
      `• **Tools & Platforms**: Git, GitHub, VS Code, LeetCode (Algorithmic Problem Solving)`;
  }

  // 4. Certifications & Leadership
  if (query.includes('certif') || query.includes('nptel') || query.includes('hackerrank') || query.includes('infosys') || query.includes('credential')) {
    return `**Verified Certifications**:\n\n` +
      `1. **Programming in C++ with OOP** — NPTEL, IIT Kharagpur (2024)\n` +
      `2. **Database Management Systems** — NPTEL, IIT Madras (2024)\n` +
      `3. **Python (Basic)** — HackerRank (2024)\n` +
      `4. **AI/ML Foundations Track** — Infosys Springboard (2024, covering Intro to AI/ML, Deep Learning, NLP, CV & Data Science)`;
  }

  if (query.includes('leadership') || query.includes('nss') || query.includes('volunt') || query.includes('extracurricular')) {
    return `**Leadership & Community Impact**:\n\n` +
      `• **NSS Volunteer** at Laxmi Institute of Technology.\n` +
      `• Organized digital literacy drives and street plays on cyber safety, impacting **200+ beneficiaries** in the community.`;
  }

  // 5. Internship / Why Hire / Roles
  if (query.includes('intern') || query.includes('hire') || query.includes('suitable') || query.includes('role') || query.includes('job')) {
    return `**Why Aryan is an exceptional candidate for AI/ML & Full-Stack Internships**:\n\n` +
      `1. **Proven Execution**: Built and deployed practical AI applications like **AI Study Sculptor** (reducing planning time by 80%) and multi-agent systems like **Jarvis**.\n` +
      `2. **Exceptional Academic Rigor**: Consistent upward academic trajectory reaching **9.85 SPI in Sem 4** at Laxmi Institute of Technology.\n` +
      `3. **Full-Stack Competency**: Proficient across the entire stack from PyTorch/FastAPI backend logic down to responsive React.js and PostgreSQL/Supabase databases.\n` +
      `4. **Target Roles**: AI/ML Intern, Full-Stack Developer Intern, Software Engineering Intern.\n` +
      `5. **Graduation**: Expected May 2028 (Available for Summer Internships).`;
  }

  // 6. Contact / Location
  if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('reach') || query.includes('linkedin') || query.includes('github') || query.includes('location')) {
    return `**Get in Touch with Aryan Kushwaha**:\n\n` +
      `• **Email**: [svgaryankushwaha9737@gmail.com](mailto:svgaryankushwaha9737@gmail.com)\n` +
      `• **Phone**: [+91 90540 31862](tel:+919054031862)\n` +
      `• **Location**: Vapi, Gujarat, India\n` +
      `• **LinkedIn**: [linkedin.com/in/aryan-kushwa-tech](https://www.linkedin.com/in/aryan-kushwa-tech/)\n` +
      `• **GitHub**: [github.com/AlgoSculptor629](https://github.com/AlgoSculptor629)\n` +
      `• **Resume**: Accessible via the "View Resume" button in the hero and navigation.`;
  }

  // 7. Currently Building / Learning
  if (query.includes('current') || query.includes('learning') || query.includes('doing now')) {
    return `**What Aryan is Currently Focused On**:\n\n` +
      `• **Building**: Jarvis AI multi-agent desktop assistant with local speech synthesis & NLP dispatching.\n` +
      `• **Learning**: Advanced PyTorch, transformer attention mechanics, and distributed LLM fine-tuning.\n` +
      `• **Exploring**: Project Aegis architecture and cloud-native systems.\n` +
      `• **Targeting**: Summer 2025/2026 AI/ML and Software Engineering Internships.`;
  }

  // Default response (grounded, strictly verified)
  return `Aryan Kushwaha is a CSE student at Laxmi Institute of Technology (9.85 Sem 4 SPI) specializing in AI/ML and full-stack development.\n\n` +
    `You can ask me about:\n` +
    `• His AI projects (**AI Study Sculptor**, **Smart Store Navigator**, **Jarvis Multi-Agent Assistant**)\n` +
    `• His technical skills (**Python, React, PyTorch, FastAPI, SQL, etc.**)\n` +
    `• His academic trajectory (**Sem 1-4 SPI progression**)\n` +
    `• Certifications (**NPTEL IIT Kharagpur/Madras, HackerRank, Infosys**)\n` +
    `• How to contact him for internship opportunities.`;
}

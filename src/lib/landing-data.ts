// ─── Portfolio Data — Prem Borde ─────────────────────────────────────────────

export const CAPABILITY_CARDS = [
  {
    title: "Fullstack Engineering",
    description:
      "End-to-end development with React, Next.js, TypeScript, Node.js, and FastAPI — from scalable REST APIs to polished, production-ready UIs.",
  },
  {
    title: "AI & LLM Integration",
    description:
      "Building intelligent pipelines with Gemini API, RAG systems using FAISS vector search, ATS scoring engines, and LLM-driven content generation.",
  },
  {
    title: "Real-time Systems",
    description:
      "Firebase-powered live data sync, WebSocket architectures, Redis caching strategies, and low-latency real-time notifications at scale.",
  },
  {
    title: "Web3 & DeFi Frontend",
    description:
      "Decentralized trading UIs with MetaMask integration, session-key 1-click execution, live account tracking, and responsive Web3 patterns.",
  },
  {
    title: "Performance Optimization",
    description:
      "Redis caching, query optimization, bundle splitting, API response streaming, and systematic state management fixes to maximize system reliability.",
  },
] as const;

export const EXPERIENCE_TIMELINE = [
  {
    year: "2026",
    role: "DevScope Intern",
    company: "Dehix · Remote",
    description:
      "Improved production-grade features including a resume editor, ATS scoring system, and real-time chat module. Integrated Google Gemini API for AI-driven resume analysis and personalized recommendations. Implemented real-time notifications using Firebase and contributed to scalable frontend architecture with React and TypeScript.",
  },
  {
    year: "2025",
    role: "AI & Cloud Intern",
    company: "Edunet Foundation (IBM SkillsBuild) · Remote",
    description:
      "Developed ResumeAI — a semantic resume-job matching system using embeddings and vector search. Built ATS scoring algorithms evaluating resume structure, skills, and impact. Integrated LLM-based automation for generating personalized content and career insights.",
  },
  {
    year: "2025",
    role: "1st Place — BackForge 2026",
    company: "Backend Engineering Hackathon",
    description:
      "Won first place at BackForge 2026 Backend Engineering Hackathon. Also led a team at Smart India Hackathon (SIH 2025) building an AI-based sports analytics platform.",
  },
  {
    year: "2023",
    role: "BE Computer Engineering",
    company: "PCET NMIET, Pune · CGPA 8.29/10",
    description:
      "Currently pursuing Bachelor of Engineering in Computer Engineering (2023–2027). Strong foundation in data structures, system design, databases, and software engineering principles.",
  },
] as const;

export const FEATURED_PROJECTS = [
  {
    title: "DEVSCOPE AI",
    category: "AI / SaaS / Developer Analytics",
    year: "2026",
    gradient: "linear-gradient(135deg,#1e1b4b,#4338ca,#6366f1)",
    description:
      "AI-powered SaaS platform that analyzes GitHub profiles and generates recruiter-style developer insights with personalized 30-day roadmaps — powered by Node.js, PostgreSQL, Redis, and Gemini AI.",
    tags: ["React", "Node.js", "PostgreSQL", "Redis", "Gemini AI"],
    link: "https://github.com/PremBorde/DevScope",
  },
  {
    title: "INSTAINJECT",
    category: "Web3 / DeFi / Trading Frontend",
    year: "2026",
    gradient: "linear-gradient(135deg,#022c22,#047857,#10b981)",
    description:
      "Decentralized trading frontend with real-time transaction handling, session-key-based 1-click execution, MetaMask wallet integration, and a responsive low-latency UI.",
    tags: ["Next.js", "TypeScript", "Web3", "MetaMask", "DeFi"],
    link: "https://github.com/PremBorde",
  },
  {
    title: "AI DOCUMENT ANALYSIS",
    category: "AI Infrastructure / RAG",
    year: "2025",
    gradient: "linear-gradient(135deg,#0c0a09,#7c2d12,#f97316)",
    description:
      "Retrieval-Augmented Generation (RAG) system for querying PDF and DOCX documents via natural language. Built with FAISS vector indexing, semantic chunking, and Gemini API for grounded responses.",
    tags: ["FastAPI", "FAISS", "Gemini API", "Python", "RAG"],
    link: "https://github.com/PremBorde",
  },
  {
    title: "RESUMEAI MATCHER",
    category: "AI / Semantic Search / HRTech",
    year: "2025",
    gradient: "linear-gradient(135deg,#1e1b4b,#831843,#ec4899)",
    description:
      "Semantic resume-job matching system using vector embeddings and ATS scoring algorithms. Evaluates resume structure, skill alignment, and impact to generate actionable insights.",
    tags: ["Python", "Embeddings", "Vector Search", "LLM", "FastAPI"],
    link: "https://github.com/PremBorde/ResumeAI",
  },
] as const;

// ─── Design System Explorer (Theme Switcher) ─────────────────────────────────

export const DESIGN_STYLES = [
  {
    id: "glassmorphism",
    name: "Glassmorphism",
    gradient: "linear-gradient(135deg,#0f0c29,#302b63,#6366f1)",
    palette: ["#0A0A0F", "#FFFFFF14", "#7C83FF", "#C4CBFF"],
    typography: "Syne / 14px body / 48px hero",
    layout: "Frosted panels, soft blur, layered depth, minimal borders.",
  },
  {
    id: "bento",
    name: "Bento Grid",
    gradient: "linear-gradient(135deg,#050505,#1a1a1a,#ffffff)",
    palette: ["#050505", "#111111", "#FFFFFF", "#888888"],
    typography: "Plus Jakarta / modular scale / tight tracking",
    layout: "Modular cards, asymmetric grid, strong hierarchy blocks.",
  },
  {
    id: "neobrutalism",
    name: "Neobrutalism",
    gradient: "linear-gradient(135deg,#FFD93D,#FF6B6B,#000000)",
    palette: ["#FFFDF5", "#000000", "#FF6B6B", "#FFD93D"],
    typography: "Space Grotesk / bold weights / high contrast",
    layout: "Hard shadows, thick borders, loud blocks, raw energy.",
  },
  {
    id: "linear",
    name: "Linear",
    gradient: "linear-gradient(135deg,#08090A,#1A1B1E,#5E6AD2)",
    palette: ["#08090A", "#1A1B1E", "#5E6AD2", "#EEEEF0"],
    typography: "Inter / subtle gradients / precise spacing",
    layout: "Dark SaaS, crisp lines, focused product UI.",
  },
  {
    id: "apple",
    name: "Apple",
    gradient: "linear-gradient(135deg,#000000,#1d1d1f,#0071E3)",
    palette: ["#000000", "#F5F5F7", "#0071E3", "#86868B"],
    typography: "SF Pro / large headlines / generous whitespace",
    layout: "Minimal, cinematic, product-first storytelling.",
  },
  {
    id: "stripe",
    name: "Stripe",
    gradient: "linear-gradient(135deg,#0A2540,#635BFF,#00D4FF)",
    palette: ["#0A2540", "#635BFF", "#00D4FF", "#F6F9FC"],
    typography: "Söhne-like sans / gradient accents",
    layout: "Structured sections, gradient mesh, clear hierarchy.",
  },
  {
    id: "modern-saas",
    name: "Modern SaaS",
    gradient: "linear-gradient(135deg,#030712,#111827,#6366F1)",
    palette: ["#030712", "#111827", "#6366F1", "#E5E7EB"],
    typography: "Clean sans / 8px grid / balanced contrast",
    layout: "Dashboard-first, card UI, conversion-focused CTAs.",
  },
  {
    id: "notion",
    name: "Notion",
    gradient: "linear-gradient(135deg,#191919,#2f2f2f,#ffffff)",
    palette: ["#FFFFFF", "#F7F6F3", "#37352F", "#2383E2"],
    typography: "Inter / doc-first / inline blocks",
    layout: "Wiki-style pages, nested blocks, calm hierarchy.",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    gradient: "linear-gradient(135deg,#0a0a0f,#1a0033,#00fff0)",
    palette: ["#0A0A0F", "#FF00FF", "#00FFF0", "#1A0033"],
    typography: "Orbitron accents / mono labels / dark canvas",
    layout: "Neon accents on dark, HUD panels, tech grids.",
  },
  {
    id: "minimal-dark",
    name: "Minimal Dark",
    gradient: "linear-gradient(135deg,#000000,#111111,#333333)",
    palette: ["#000000", "#111111", "#FFFFFF", "#666666"],
    typography: "Helvetica Neue / ultra-light / max whitespace",
    layout: "Monochrome, sparse, typography-led layouts.",
  },
  {
    id: "swiss",
    name: "Swiss",
    gradient: "linear-gradient(135deg,#ffffff,#f5f5f5,#ff0000)",
    palette: ["#FFFFFF", "#000000", "#FF0000", "#F5F5F5"],
    typography: "Helvetica / grid system / asymmetric balance",
    layout: "International typographic style, strict grids.",
  },
  {
    id: "soft-ui",
    name: "Soft UI",
    gradient: "linear-gradient(135deg,#1a1a2e,#16213e,#e94560)",
    palette: ["#1A1A2E", "#E94560", "#F5F5F5", "#533483"],
    typography: "Nunito / rounded / soft shadows",
    layout: "Neumorphic touches, pill buttons, gentle depth.",
  },
  {
    id: "dark-luxury",
    name: "Dark Luxury",
    gradient: "linear-gradient(135deg,#0d0d0d,#1a1a1a,#c9a962)",
    palette: ["#0D0D0D", "#C9A962", "#F5F0E8", "#2A2A2A"],
    typography: "Playfair Display / serif headlines / gold accents",
    layout: "Premium feel, generous margins, refined contrast.",
  },
  {
    id: "editorial",
    name: "Editorial",
    gradient: "linear-gradient(135deg,#fafafa,#e5e5e5,#171717)",
    palette: ["#FAFAFA", "#171717", "#737373", "#EF4444"],
    typography: "Instrument Serif / magazine columns / pull quotes",
    layout: "Story-driven, asymmetric columns, bold headlines.",
  },
] as const;

export type StyleId = (typeof DESIGN_STYLES)[number]["id"];

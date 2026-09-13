// ─── Portfolio Data — Prem Borde ─────────────────────────────────────────────

export const CAPABILITY_CARDS = [
  {
    title: "Fullstack Engineering",
    description:
      "End-to-end development with React, Next.js, TypeScript, Node.js, Express.js, and Fastify — from scalable REST APIs to polished, responsive production UIs.",
  },
  {
    title: "AI & LLM Integration",
    description:
      "Building intelligent pipelines with Gemini API Function Calling, RAG systems with vector embeddings, ATS scoring engines, and automated developer insights.",
  },
  {
    title: "Real-time & Extension Systems",
    description:
      "Firebase authentication and live data synchronization, Chrome MV3 extension architecture, WebSockets, and low-latency notifications across micro-frontends.",
  },
  {
    title: "Database & Concurrency",
    description:
      "Engineered concurrency-safe inventory using atomic PostgreSQL updates and Prisma transactions, MongoDB schemas, and Supabase integrations.",
  },
  {
    title: "Performance & Optimization",
    description:
      "Redis caching layer cutting repeated upstream API calls, query optimization, Docker containerization, Postman testing, and production debugging.",
  },
] as const;

export const EXPERIENCE_TIMELINE = [
  {
    year: "2026",
    role: "Full Stack Intern",
    company: "Dehix · Remote",
    description:
      "Built and shipped the ATS Checker, Resume Editor, real-time Chat/Messaging, Notifications, User Profiles, and Dashboards modules. Developed REST APIs, Firebase authentication and real-time data sync. Contributed across Frontend, Admin, Backend, and Chrome Extension codebases with 50+ commits and merged PRs.",
  },
  {
    year: "2026",
    role: "Hackathon Champion & Team Leader",
    company: "BackForge 2026 & Smart India Hackathon",
    description:
      "Secured 1st Place at BackForge 2026 Backend Engineering Hackathon. Led a 5-person engineering team in Smart India Hackathon (SIH) 2024 and 2025 building end-to-end platforms.",
  },
  {
    year: "2023 – 2027",
    role: "B.E. Computer Engineering",
    company: "PCET NMIET, Pune · CGPA: 8.3 / 10",
    description:
      "Pursuing Bachelor of Engineering in Computer Engineering. Core coursework in Data Structures, Algorithms, Database Management Systems, System Design, and Applied AI.",
  },
  {
    year: "2021 – 2023",
    role: "Higher Secondary Certificate (HSC)",
    company: "Dr. D.Y. Patil Junior College · 81%",
    description:
      "Completed Higher Secondary Certificate in Science with distinction (81%).",
  },
] as const;

export const FEATURED_PROJECTS = [
  {
    title: "DEVSCOPE AI",
    category: "AI / SaaS / Developer Analytics",
    year: "2026",
    gradient: "linear-gradient(135deg,#1e1b4b,#4338ca,#6366f1)",
    description:
      "Full-stack GitHub analytics platform with a deterministic 0–100 scoring engine covering repository quality, activity, technology diversity, popularity, and profile completeness. Features Redis caching and Gemini AI for recruiter-style insights and 30-day roadmaps.",
    tags: ["React", "Node.js", "Express.js", "PostgreSQL", "Redis", "Gemini API"],
    github: "https://github.com/PremBorde/DevScope",
    liveDemo: "https://dev-scope-frontend.vercel.app/",
    link: "https://dev-scope-frontend.vercel.app/",
  },
  {
    title: "ZARIA ATELIER",
    category: "AI / Next.js / E-Commerce Platform",
    year: "2026",
    gradient: "linear-gradient(135deg,#18181b,#4f46e5,#9333ea)",
    description:
      "Full-stack e-commerce platform with product variants, cart, checkout, order management, authentication, and admin controls. Engineered concurrency-safe inventory using atomic PostgreSQL updates and Prisma transactions, with Gemini Function Calling for grounded product recommendations.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini API"],
    github: "https://github.com/PremBorde/Boutique_ecommerce",
    liveDemo: "https://boutique-ecommerce-six.vercel.app/",
    link: "https://boutique-ecommerce-six.vercel.app/",
  },
  {
    title: "DEHIX BROWSER EXTENSION",
    category: "Chrome MV3 / Verification / Web3",
    year: "2026",
    gradient: "linear-gradient(135deg,#022c22,#047857,#10b981)",
    description:
      "Chrome MV3 extension enabling freelancer verification through GitHub profile and repository analysis. Integrated Firebase authentication, GitHub OAuth, role-based access control, and smart contract verification with ethers.js.",
    tags: ["Plasmo", "React", "TypeScript", "Fastify", "MongoDB", "ethers.js"],
    github: "https://github.com/PremBorde/Dehix-Browser-Extension",
    liveDemo: null,
    link: "https://github.com/PremBorde/Dehix-Browser-Extension",
  },
  {
    title: "RESUMEAI MATCHER",
    category: "AI / Semantic Search / HRTech",
    year: "2025",
    gradient: "linear-gradient(135deg,#1e1b4b,#831843,#ec4899)",
    description:
      "Semantic resume-job matching system using vector embeddings and ATS scoring algorithms. Evaluates resume structure, skill alignment, and impact to generate actionable insights and recruiter recommendations.",
    tags: ["Python", "FastAPI", "Vector Search", "Gemini API", "RAG"],
    github: "https://github.com/PremBorde",
    liveDemo: null,
    link: "https://github.com/PremBorde",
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

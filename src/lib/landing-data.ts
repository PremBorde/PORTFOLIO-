// ─── Portfolio Data — Prem Borde ─────────────────────────────────────────────

export const CAPABILITY_CARDS = [
  {
    title: "Full-Stack Engineering",
    description:
      "End-to-end web applications with React.js, Next.js, TypeScript, Tailwind CSS, Zustand, Redux, Node.js, Express.js, FastAPI, and Prisma — from scalable REST APIs to responsive production UIs.",
  },
  {
    title: "AI, RAG & Agentic Systems",
    description:
      "Hybrid retrieval (FAISS + BM25), LangGraph query routing, Gemini API Function Calling, prompt engineering, and human-in-the-loop workflows for reliable AI assistants.",
  },
  {
    title: "Databases & Concurrency",
    description:
      "Concurrency-safe inventory and order lifecycles using atomic PostgreSQL updates and Prisma transactions, alongside MongoDB, MySQL, SQLite, and Redis caching.",
  },
  {
    title: "DevOps & Observability",
    description:
      "Containerized microservice monitoring with Docker, Prometheus, Loki, and Grafana, plus GitHub Actions CI/CD, Postman API testing, and root-cause incident diagnosis.",
  },
  {
    title: "Extensions & Real-Time",
    description:
      "Chrome MV3 browser extensions built with Plasmo, Firebase authentication and real-time sync, GitHub OAuth, SSE response streaming, and Web2 identity verification workflows.",
  },
] as const;

export const CURRENTLY_EXPLORING = [
  "Google Agent Development Kit (ADK)",
  "Multi-Agent Systems",
  "Advanced RAG Architectures",
  "FastAPI & Python Backends",
  "Scalable System Design",
] as const;

export interface FeaturedProject {
  number: string;
  title: string;
  subtitle: string;
  category: string;
  priority: string;
  year: string;
  gradient: string;
  image?: string;
  description: string;
  features: readonly string[];
  tags: readonly string[];
  github: string | null;
  liveDemo: string | null;
  link: string | null;
}

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    number: "01",
    title: "PERSONAL AI AGENT STUDIO",
    subtitle: "Agentic RAG",
    category: "Generative AI & Agents",
    priority: "Flagship AI Project",
    year: "2026",
    gradient: "linear-gradient(135deg,#0f172a,#312e81,#06b6d4)",
    image: "/agentic-rag.png",
    description:
      "An intelligent AI assistant that combines hybrid document retrieval, agentic workflows and external tool integration to provide context-aware responses and execute multi-step tasks.",
    features: [
      "Hybrid retrieval using FAISS and BM25",
      "LangGraph-based intelligent query routing",
      "Gmail, Google Calendar and task integration",
      "Human-in-the-loop approval for controlled actions",
      "Real-time response streaming using SSE",
      "Evaluation of five retrieval approaches on 25 labelled queries",
    ],
    tags: ["Python", "FastAPI", "LangGraph", "Gemini", "FAISS", "BM25", "React", "SQLite"],
    github: "https://github.com/PremBorde/Agentic_RAG",
    liveDemo: "https://agentic-rag-ecru.vercel.app/",
    link: "https://agentic-rag-ecru.vercel.app/",
  },
  {
    number: "02",
    title: "ZARIA ATELIER",
    subtitle: "AI-Powered Luxury E-Commerce",
    category: "Full Stack + AI",
    priority: "Featured",
    year: "2026",
    gradient: "linear-gradient(135deg,#18181b,#4f46e5,#9333ea)",
    image: "/zaria-atelier.jpg",
    description:
      "A full-stack luxury fashion e-commerce platform featuring an intelligent shopping assistant, secure order processing and concurrency-safe inventory management.",
    features: [
      "Dynamic product filtering and persistent shopping cart",
      "Secure authentication and role-based admin dashboard",
      "Gemini shopping assistant with database-grounded function calling",
      "Atomic stock deduction to prevent overselling",
      "Server-side pricing and coupon validation",
      "Order lifecycle management and automatic stock restoration on eligible cancellations",
    ],
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth", "Zustand", "Gemini SDK", "GSAP", "Framer Motion"],
    github: "https://github.com/PremBorde/Boutique_ecommerce",
    liveDemo: "https://boutique-ecommerce-six.vercel.app/",
    link: "https://boutique-ecommerce-six.vercel.app/",
  },
  {
    number: "03",
    title: "DEVSCOPE AI",
    subtitle: "Developer Intelligence Platform",
    category: "AI Analytics",
    priority: "Featured",
    year: "2026",
    gradient: "linear-gradient(135deg,#1e1b4b,#4338ca,#6366f1)",
    image: "/devscope-ai.jpg",
    description:
      "An AI-powered developer analytics platform that evaluates GitHub profiles and repositories, generates structured developer scores and provides personalized improvement roadmaps.",
    features: [
      "GitHub profile and repository analysis",
      "Deterministic scoring across five dimensions",
      "Developer score ranging from 0–100",
      "Gemini-powered insights and personalized learning roadmaps",
      "Developer profile comparisons",
      "Redis caching for efficient data retrieval",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "Gemini API", "GitHub API"],
    github: "https://github.com/PremBorde/DevScope",
    liveDemo: "https://dev-scope-frontend.vercel.app/",
    link: "https://dev-scope-frontend.vercel.app/",
  },
  {
    number: "04",
    title: "AIOPS PLATFORM",
    subtitle: "Intelligent Incident Detection & Root Cause Analysis",
    category: "AI + DevOps",
    priority: "Major Project",
    year: "2026",
    gradient: "linear-gradient(135deg,#1e1b4b,#7c2d12,#f59e0b)",
    description:
      "An AI-assisted observability and incident management system designed to detect failures, identify root causes and support controlled recovery in distributed microservice architectures.",
    features: [
      "Monitoring of five distributed microservices",
      "Nine simulated failure scenarios",
      "Real-time metrics and log collection",
      "Dependency-based root cause identification",
      "Gemini-powered incident diagnosis",
      "RAG-based retrieval from eight operational runbooks",
      "Human-approved remediation and recovery verification",
    ],
    tags: ["React.js", "React Flow", "Node.js", "Express.js", "Docker", "Prometheus", "Loki", "Grafana", "Gemini"],
    github: "https://github.com/PremBorde/Intelligent-AIOps",
    liveDemo: null,
    link: "https://github.com/PremBorde/Intelligent-AIOps",
  },
  {
    number: "05",
    title: "DEHIX BROWSER EXTENSION",
    subtitle: "Web2 Identity & Profile Verification",
    category: "Industry Experience",
    priority: "Professional",
    year: "2026",
    gradient: "linear-gradient(135deg,#022c22,#047857,#10b981)",
    image: "/dehix.png",
    description:
      "A browser extension designed to streamline Web2 identity verification and developer profile authentication through integrated authentication and backend verification workflows.",
    features: [
      "Chrome browser extension development",
      "Web2 identity verification workflows",
      "Firebase authentication and GitHub OAuth",
      "Backend REST API integration",
      "Reusable React and TypeScript components",
      "User profile and verification management",
    ],
    tags: ["React.js", "TypeScript", "Plasmo", "Firebase", "MongoDB", "REST APIs"],
    github: "https://github.com/PremBorde/Dehix_extension",
    liveDemo: null,
    link: "https://github.com/PremBorde/Dehix_extension",
  },
];

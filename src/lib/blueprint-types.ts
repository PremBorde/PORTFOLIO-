export type UserRole =
  | "student"
  | "founder"
  | "developer"
  | "designer"
  | "freelancer";

export type SkillLevel = "beginner" | "intermediate" | "advanced";

export type FocusType = "design" | "functionality" | "balanced";

export type StyleType =
  | "glassmorphism"
  | "bento"
  | "neobrutalism"
  | "linear"
  | "apple"
  | "stripe"
  | "notion"
  | "modern-saas"
  | "cyberpunk"
  | "minimal-dark"
  | "swiss"
  | "soft-ui"
  | "dark-luxury"
  | "editorial";

export type PersonalityType =
  | "professional"
  | "mentor"
  | "friendly"
  | "sarcastic"
  | "brutally-honest";

export interface GenerateRequest {
  idea: string;
  role: UserRole;
  skill: SkillLevel;
  focus: FocusType;
  style: StyleType;
  personality: PersonalityType;
}

export interface Blueprint {
  prd: {
    problemStatement: string;
    targetUsers: string[];
    features: string[];
    successMetrics: string[];
  };
  appFlow: { steps: string[] };
  techStack: {
    category: string;
    items: { name: string; rationale: string }[];
  }[];
  database: {
    tables: {
      name: string;
      fields: { name: string; type: string }[];
    }[];
    relations: string[];
  };
  api: {
    endpoints: {
      path: string;
      method: string;
      payload: string;
      response: string;
    }[];
  };
  roadmap: {
    weeks: { week: number; title: string; tasks: string[] }[];
  };
  promptPack: { tool: string; prompt: string }[];
  designDna: {
    colorPalette: string[];
    typography: string;
    spacingRules: string;
    componentSystem: string;
    layoutStructure: string;
    uiReferences: string[];
    animationSuggestions: string[];
  };
  animationBlueprint: {
    heroAnimation: string;
    cardAnimation: string;
    scrollEffects: string;
    parallax: string;
    gsapSequences: string;
    lenisSmoothScroll: string;
    threeDUsage: string;
    microInteractions: string;
    loadingStates: string;
  };
}

export const USER_ROLES: { value: UserRole; label: string }[] = [
  { value: "student", label: "Student" },
  { value: "founder", label: "Founder" },
  { value: "developer", label: "Developer" },
  { value: "designer", label: "Designer" },
  { value: "freelancer", label: "Freelancer" },
];

export const SKILL_LEVELS: { value: SkillLevel; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

export const FOCUS_TYPES: { value: FocusType; label: string }[] = [
  { value: "design", label: "Design First" },
  { value: "functionality", label: "Functionality First" },
  { value: "balanced", label: "Balanced" },
];

export const STYLE_TYPES: { value: StyleType; label: string }[] = [
  { value: "glassmorphism", label: "Glassmorphism" },
  { value: "bento", label: "Bento Grid" },
  { value: "neobrutalism", label: "Neobrutalism" },
  { value: "linear", label: "Linear" },
  { value: "apple", label: "Apple" },
  { value: "stripe", label: "Stripe" },
  { value: "notion", label: "Notion" },
  { value: "modern-saas", label: "Modern SaaS" },
  { value: "cyberpunk", label: "Cyberpunk" },
  { value: "minimal-dark", label: "Minimal Dark" },
  { value: "swiss", label: "Swiss" },
  { value: "soft-ui", label: "Soft UI" },
  { value: "dark-luxury", label: "Dark Luxury" },
  { value: "editorial", label: "Editorial" },
];

export const PERSONALITY_TYPES: { value: PersonalityType; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "mentor", label: "Mentor" },
  { value: "friendly", label: "Friendly" },
  { value: "sarcastic", label: "Sarcastic" },
  { value: "brutally-honest", label: "Brutally Honest" },
];

export const PROMPT_TOOLS = [
  "ChatGPT",
  "Claude",
  "Cursor",
  "Lovable",
  "Bolt",
  "v0",
  "Stitch",
  "Windsurf",
] as const;

import type { StyleId } from "@/lib/landing-data";

export interface StyleTheme {
  fontFamily: string;
  titleColor: string;
  bodyColor: string;
  mutedColor: string;
  labelColor: string;
  panelBg: string;
  panelBorder: string;
  titleTransform: "uppercase" | "none" | "capitalize";
  titleWeight: number;
  titleTracking: string;
  titleSize: string;
}

const DEFAULT: StyleTheme = {
  fontFamily: "var(--font-outfit), sans-serif",
  titleColor: "#ffffff",
  bodyColor: "rgba(255,255,255,0.75)",
  mutedColor: "rgba(255,255,255,0.45)",
  labelColor: "#818cf8",
  panelBg: "rgba(255,255,255,0.03)",
  panelBorder: "rgba(255,255,255,0.1)",
  titleTransform: "uppercase",
  titleWeight: 700,
  titleTracking: "-0.02em",
  titleSize: "clamp(1.35rem,3vw,2rem)",
};

export const STYLE_THEMES: Record<StyleId, StyleTheme> = {
  glassmorphism: {
    ...DEFAULT,
    titleColor: "#C4CBFF",
    bodyColor: "rgba(196,203,255,0.85)",
    mutedColor: "rgba(196,203,255,0.5)",
    labelColor: "#7C83FF",
    panelBg: "rgba(99,102,241,0.1)",
    panelBorder: "rgba(124,131,255,0.3)",
    titleTracking: "0.08em",
  },
  bento: {
    ...DEFAULT,
    titleColor: "#FFFFFF",
    bodyColor: "rgba(255,255,255,0.8)",
    mutedColor: "rgba(136,136,136,0.9)",
    labelColor: "#888888",
    panelBg: "rgba(17,17,17,0.9)",
    panelBorder: "rgba(255,255,255,0.15)",
    titleTransform: "none",
    titleWeight: 800,
  },
  neobrutalism: {
    fontFamily: "var(--font-space), sans-serif",
    titleColor: "#000000",
    bodyColor: "#000000",
    mutedColor: "rgba(0,0,0,0.65)",
    labelColor: "#FF6B6B",
    panelBg: "#FFFDF5",
    panelBorder: "#000000",
    titleTransform: "uppercase",
    titleWeight: 800,
    titleTracking: "0.04em",
    titleSize: "clamp(1.75rem,4vw,2.5rem)",
  },
  linear: {
    ...DEFAULT,
    titleColor: "#EEEEF0",
    bodyColor: "rgba(238,238,240,0.75)",
    mutedColor: "rgba(238,238,240,0.4)",
    labelColor: "#5E6AD2",
    panelBg: "rgba(26,27,30,0.95)",
    panelBorder: "rgba(94,106,210,0.35)",
    titleTransform: "none",
    titleWeight: 600,
  },
  apple: {
    fontFamily: "var(--font-dm-sans), -apple-system, sans-serif",
    titleColor: "#F5F5F7",
    bodyColor: "rgba(245,245,247,0.75)",
    mutedColor: "#86868B",
    labelColor: "#0071E3",
    panelBg: "rgba(0,0,0,0.85)",
    panelBorder: "rgba(245,245,247,0.12)",
    titleTransform: "none",
    titleWeight: 600,
    titleTracking: "-0.03em",
    titleSize: "clamp(2rem,4.5vw,3rem)",
  },
  stripe: {
    ...DEFAULT,
    titleColor: "#F6F9FC",
    bodyColor: "rgba(246,249,252,0.8)",
    mutedColor: "rgba(0,212,255,0.6)",
    labelColor: "#635BFF",
    panelBg: "rgba(10,37,64,0.85)",
    panelBorder: "rgba(99,91,255,0.35)",
    titleTransform: "none",
    titleWeight: 700,
  },
  "modern-saas": {
    ...DEFAULT,
    titleColor: "#E5E7EB",
    bodyColor: "rgba(229,231,235,0.8)",
    mutedColor: "rgba(99,102,241,0.6)",
    labelColor: "#6366F1",
    panelBg: "rgba(17,24,39,0.9)",
    panelBorder: "rgba(99,102,241,0.3)",
    titleTransform: "none",
    titleWeight: 700,
  },
  notion: {
    fontFamily: "var(--font-dm-sans), sans-serif",
    titleColor: "#37352F",
    bodyColor: "#37352F",
    mutedColor: "rgba(55,53,47,0.6)",
    labelColor: "#2383E2",
    panelBg: "#FFFFFF",
    panelBorder: "rgba(55,53,47,0.12)",
    titleTransform: "none",
    titleWeight: 700,
    titleTracking: "-0.01em",
    titleSize: "clamp(1.5rem,3.5vw,2.25rem)",
  },
  cyberpunk: {
    fontFamily: "var(--font-mono), monospace",
    titleColor: "#00FFF0",
    bodyColor: "rgba(0,255,240,0.85)",
    mutedColor: "rgba(255,0,255,0.55)",
    labelColor: "#FF00FF",
    panelBg: "rgba(10,10,15,0.95)",
    panelBorder: "rgba(0,255,240,0.35)",
    titleTransform: "uppercase",
    titleWeight: 700,
    titleTracking: "0.12em",
    titleSize: "clamp(1.25rem,3vw,2rem)",
  },
  "minimal-dark": {
    fontFamily: "var(--font-dm-sans), sans-serif",
    titleColor: "#FFFFFF",
    bodyColor: "rgba(255,255,255,0.55)",
    mutedColor: "rgba(255,255,255,0.3)",
    labelColor: "#666666",
    panelBg: "#000000",
    panelBorder: "rgba(255,255,255,0.08)",
    titleTransform: "none",
    titleWeight: 200,
    titleTracking: "-0.04em",
    titleSize: "clamp(2rem,5vw,3.25rem)",
  },
  swiss: {
    fontFamily: "Helvetica, Arial, sans-serif",
    titleColor: "#000000",
    bodyColor: "#000000",
    mutedColor: "rgba(0,0,0,0.55)",
    labelColor: "#FF0000",
    panelBg: "#FFFFFF",
    panelBorder: "#000000",
    titleTransform: "uppercase",
    titleWeight: 700,
    titleTracking: "0.02em",
    titleSize: "clamp(1.75rem,4vw,2.5rem)",
  },
  "soft-ui": {
    fontFamily: "var(--font-outfit), sans-serif",
    titleColor: "#E94560",
    bodyColor: "rgba(245,245,245,0.85)",
    mutedColor: "rgba(233,69,96,0.5)",
    labelColor: "#533483",
    panelBg: "rgba(26,26,46,0.95)",
    panelBorder: "rgba(233,69,96,0.25)",
    titleTransform: "none",
    titleWeight: 600,
    titleTracking: "-0.01em",
    titleSize: DEFAULT.titleSize,
  },
  "dark-luxury": {
    fontFamily: "var(--font-serif), Georgia, serif",
    titleColor: "#C9A962",
    bodyColor: "rgba(245,240,232,0.85)",
    mutedColor: "rgba(201,169,98,0.5)",
    labelColor: "#C9A962",
    panelBg: "rgba(13,13,13,0.95)",
    panelBorder: "rgba(201,169,98,0.3)",
    titleTransform: "none",
    titleWeight: 400,
    titleTracking: "0.02em",
    titleSize: "clamp(2rem,4.5vw,3rem)",
  },
  editorial: {
    fontFamily: "var(--font-serif), Georgia, serif",
    titleColor: "#171717",
    bodyColor: "#171717",
    mutedColor: "rgba(23,23,23,0.55)",
    labelColor: "#EF4444",
    panelBg: "#FAFAFA",
    panelBorder: "rgba(23,23,23,0.12)",
    titleTransform: "none",
    titleWeight: 400,
    titleTracking: "-0.01em",
    titleSize: "clamp(1.75rem,4vw,2.75rem)",
  },
};

export function getStyleTheme(id: StyleId): StyleTheme {
  return STYLE_THEMES[id] ?? DEFAULT;
}

export function getSiteThemeVars(id: StyleId): Record<string, string> {
  const theme = getStyleTheme(id);

  if (id === "neobrutalism") {
    return {
      "--site-accent": "#FF6B6B",
      "--site-accent-2": "#FFD93D",
      "--site-accent-3": "#000000",
      "--site-panel-bg": "#FFFDF5",
      "--site-panel-border": "#000000",
      "--site-glow": "transparent",
      "--site-fg": "#000000",
      "--site-muted-fg": "rgba(0,0,0,0.65)",
      "--site-brutal-shadow": "6px 6px 0 #000000",
    };
  }

  const accent2 = theme.titleColor.startsWith("rgba") ? theme.labelColor : theme.titleColor;
  const isLightPanel = id === "notion" || id === "swiss" || id === "editorial";
  return {
    "--site-accent": theme.labelColor,
    "--site-accent-2": accent2,
    "--site-accent-3": theme.labelColor,
    "--site-panel-bg": theme.panelBg,
    "--site-panel-border": theme.panelBorder,
    "--site-glow": `${theme.labelColor}22`,
    "--site-fg": isLightPanel ? theme.bodyColor : "#ffffff",
    "--site-muted-fg": isLightPanel ? theme.mutedColor : "rgba(255,255,255,0.6)",
    "--site-brutal-shadow": "none",
  };
}

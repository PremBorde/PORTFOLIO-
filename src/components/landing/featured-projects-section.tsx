"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURED_PROJECTS, type FeaturedProject } from "@/lib/landing-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DotGrid, NoiseOverlay } from "./decor";
import {
  Activity,
  Bot,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Layers,
  Sparkles,
  X,
} from "lucide-react";

const PROJECT_ACCENTS = [
  { title: "#22d3ee", glow: "rgba(34,211,238,0.40)", border: "rgba(34,211,238,0.65)" },
  { title: "#f5c26b", glow: "rgba(245,194,107,0.38)", border: "rgba(245,194,107,0.65)" },
  { title: "#fb923c", glow: "rgba(251,146,60,0.40)", border: "rgba(251,146,60,0.65)" },
  { title: "#fbbf24", glow: "rgba(251,191,36,0.40)", border: "rgba(251,191,36,0.65)" },
  { title: "#34d399", glow: "rgba(52,211,153,0.40)", border: "rgba(52,211,153,0.65)" },
] as const;

function SplitTitle({ title, color }: { title: string; color: string }) {
  const words = title.split(" ");
  let charOffset = 0;
  const totalChars = title.length;

  return (
    <motion.h3
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-wrap justify-center gap-x-[0.3em] gap-y-1 px-6 text-center text-[clamp(1.9rem,3.6vw,3.25rem)] font-extrabold uppercase leading-[1.05] tracking-tight drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]"
      aria-label={title}
    >
      {words.map((word, wordIdx) => (
        <span key={`${title}-w-${wordIdx}`} className="inline-flex whitespace-nowrap">
          {word.split("").map((char, i) => {
            const idx = charOffset++;
            return (
              <span key={`${title}-${wordIdx}-${i}`} className="inline-block overflow-hidden pb-0.5">
                <motion.span
                  className="inline-block"
                  style={{ color }}
                  variants={{
                    hidden: { y: "115%" },
                    visible: {
                      y: 0,
                      transition: {
                        duration: 0.28,
                        delay: idx * 0.015,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                    exit: {
                      y: "-115%",
                      transition: {
                        duration: 0.18,
                        delay: (totalChars - 1 - idx) * 0.008,
                        ease: [0.55, 0, 1, 0.45],
                      },
                    },
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </motion.h3>
  );
}

function ProjectVisualBackground({ project }: { project: FeaturedProject }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover object-top opacity-45 transition-opacity duration-300 group-hover:opacity-40"
      />
    );
  }

  if (project.number === "01") {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between p-6"
        style={{ background: project.gradient }}
      >
        <div className="absolute inset-0 bg-[#070812]/78" />
        <div className="relative z-10 flex items-center justify-between pt-8 font-mono text-[11px] text-cyan-300/80">
          <span className="inline-flex items-center gap-1.5">
            <Bot className="h-3.5 w-3.5" />
            agentic-rag-pipeline
          </span>
          <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[10px]">
            SSE Streaming
          </span>
        </div>
        <div className="relative z-10 mb-24 grid grid-cols-2 gap-2.5 font-mono text-[11px] opacity-75 transition-opacity duration-300 group-hover:opacity-25">
          <div className="rounded-xl border border-cyan-400/25 bg-black/50 p-2.5 text-cyan-100">
            <p className="text-[10px] text-cyan-400/80">HYBRID RETRIEVAL</p>
            <p className="mt-0.5 font-semibold">FAISS + BM25</p>
          </div>
          <div className="rounded-xl border border-indigo-400/25 bg-black/50 p-2.5 text-indigo-100">
            <p className="text-[10px] text-indigo-400/80">WORKFLOW</p>
            <p className="mt-0.5 font-semibold">LangGraph + HITL</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between p-6"
      style={{ background: project.gradient }}
    >
      <div className="absolute inset-0 bg-[#09070c]/80" />
      <div className="relative z-10 flex items-center justify-between pt-8 font-mono text-[11px] text-amber-300/85">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5" />
          aiops-observability
        </span>
        <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 text-[10px]">
          Human-Approved RCA
        </span>
      </div>
      <div className="relative z-10 mb-20 grid grid-cols-2 gap-2.5 font-mono text-[11px] opacity-80 transition-opacity duration-300 group-hover:opacity-30">
        <div className="rounded-xl border border-amber-400/25 bg-black/50 p-3 text-amber-100">
          <p className="text-[10px] text-amber-400/80">TELEMETRY</p>
          <p className="mt-0.5 font-semibold">Prometheus + Loki</p>
        </div>
        <div className="rounded-xl border border-orange-400/25 bg-black/50 p-3 text-orange-100">
          <p className="text-[10px] text-orange-400/80">DIAGNOSIS</p>
          <p className="mt-0.5 font-semibold">Gemini + 8 Runbooks</p>
        </div>
      </div>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const [active, setActive] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-16">
      <DotGrid className="opacity-25" />
      <NoiseOverlay />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">
              Selected Work
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Projects that{" "}
              <span className="text-gradient">speak for themselves.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/50">
            Five engineering builds across{" "}
            <span className="text-emerald-400/90">
              Agentic AI, Full-Stack, Analytics, and DevOps
            </span>
            . Hover to preview or click to inspect details.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isFlagship={index === 0}
              accent={PROJECT_ACCENTS[index] ?? PROJECT_ACCENTS[0]}
              active={active === index}
              dimmed={active !== null && active !== index}
              onEnter={() => setActive(index)}
              onLeave={() => setActive(null)}
              onInspect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Interactive shadcn Card + Tabs Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <Card className="border-white/15 bg-[#0a0a10]/95 shadow-2xl">
                <CardHeader className="border-b border-white/10 pb-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-cyan-400">
                          {selectedProject.number}
                        </span>
                        <Badge className="cursor-default border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] text-violet-200">
                          {selectedProject.priority}
                        </Badge>
                        <Badge className="cursor-default border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/60">
                          {selectedProject.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl md:text-2xl">
                        {selectedProject.title}{" "}
                        <span className="font-normal text-white/65">
                          — {selectedProject.subtitle}
                        </span>
                      </CardTitle>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-white/60 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="pt-2 text-sm leading-relaxed text-white/65">
                    {selectedProject.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-5">
                  <Tabs defaultValue="features" className="w-full">
                    <TabsList className="w-full justify-start border-white/10 bg-white/[0.03] p-1">
                      <TabsTrigger value="features" className="gap-1.5 text-xs">
                        <Sparkles className="h-3.5 w-3.5" />
                        Key Features
                      </TabsTrigger>
                      <TabsTrigger value="stack" className="gap-1.5 text-xs">
                        <Layers className="h-3.5 w-3.5" />
                        Tech Stack ({selectedProject.tags.length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="features" className="mt-4">
                      <ul className="space-y-2.5">
                        {selectedProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-white/80"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>

                    <TabsContent value="stack" className="mt-4">
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag) => (
                          <Badge
                            key={tag}
                            className="cursor-default border-white/12 bg-white/[0.05] px-3 py-1 text-xs text-white/80"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {selectedProject.github ? (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/10"
                        >
                          GitHub Repository
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-white/40">
                          GitHub: Link pending
                        </span>
                      )}
                      {selectedProject.liveDemo ? (
                        <a
                          href={selectedProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/30"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs text-white/40">
                          Live Demo: Not available
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="text-xs text-white/45 transition-colors hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isFlagship,
  accent,
  active,
  dimmed,
  onEnter,
  onLeave,
  onInspect,
}: {
  project: FeaturedProject;
  index: number;
  isFlagship: boolean;
  accent: (typeof PROJECT_ACCENTS)[number];
  active: boolean;
  dimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onInspect: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `translate(${x * 14}px, ${y * 14}px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (el) el.style.transform = "translate(0px,0px)";
    onLeave();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      animate={{
        opacity: dimmed ? 0.35 : 1,
        filter: dimmed ? "blur(2px)" : "blur(0px)",
      }}
      onMouseEnter={onEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onInspect}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 transition-[border-color,box-shadow] duration-300 will-change-transform ${
        isFlagship ? "md:col-span-2 aspect-[16/10] md:aspect-auto md:h-[300px]" : "aspect-[16/11]"
      }`}
      style={
        active
          ? {
              borderColor: accent.border,
              boxShadow: `0 0 60px ${accent.glow}`,
            }
          : undefined
      }
    >
      {/* Magnetic inner background */}
      <div
        ref={ref}
        className="absolute inset-0 scale-105 transition-transform duration-700 ease-out group-hover:scale-110"
      >
        <ProjectVisualBackground project={project} />
        <div className="absolute inset-0 bg-grid-lines opacity-20" />
      </div>

      {/* Gradient overlay — stronger contrast so text & SplitTitle never look faint */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/30 opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

      {/* Earlier SplitTitle hover reveal — scoped cleanly inside card so it never clips */}
      <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center pb-20 md:flex">
        <AnimatePresence mode="wait">
          {active && <SplitTitle key={project.title} title={project.title} color={accent.title} />}
        </AnimatePresence>
      </div>

      {/* Top badges */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5">
        <Badge className="cursor-default border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold text-white/90 backdrop-blur-md">
          {project.number} · {project.priority}
        </Badge>
        <span className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] text-white/55 backdrop-blur-md">
          {project.year}
        </span>
      </div>

      {/* Bottom project info */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col justify-end p-6">
        <div className="translate-y-1 transition-all duration-300 group-hover:translate-y-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xl font-bold tracking-tight text-white">
                {project.title}
                <span className="ml-2 text-sm font-medium text-white/75">
                  — {project.subtitle}
                </span>
              </p>
              <p
                className="text-xs font-semibold uppercase tracking-widest text-white/75 transition-colors duration-300"
                style={active ? { color: accent.title } : undefined}
              >
                {project.category}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-2 opacity-95 transition-opacity duration-300 group-hover:opacity-100">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  <GitBranch className="h-3 w-3" />
                  GitHub
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/20 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md transition-colors hover:bg-emerald-500/30"
                >
                  Live Demo ↗
                </a>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/15 px-3 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md transition-colors hover:bg-cyan-500/25"
              >
                Details →
              </button>
            </div>
          </div>

          <p className="mt-2 line-clamp-2 max-w-3xl text-[13px] leading-relaxed text-white/85">
            {project.description}
          </p>

          {/* Tags — visible on hover */}
          <div className="mt-3 flex flex-wrap gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[10px] text-white/75 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

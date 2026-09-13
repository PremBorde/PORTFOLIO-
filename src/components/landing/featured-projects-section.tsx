"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURED_PROJECTS } from "@/lib/landing-data";
import { DotGrid, NoiseOverlay } from "./decor";

type Project = (typeof FEATURED_PROJECTS)[number];

const PROJECT_ACCENTS = [
  { title: "#c7d2fe", glow: "rgba(129,140,248,0.35)", border: "rgba(129,140,248,0.55)" },
  { title: "#6ee7b7", glow: "rgba(52,211,153,0.35)", border: "rgba(52,211,153,0.55)" },
  { title: "#fdba74", glow: "rgba(251,146,60,0.35)", border: "rgba(251,146,60,0.55)" },
  { title: "#f9a8d4", glow: "rgba(236,72,153,0.35)", border: "rgba(236,72,153,0.55)" },
] as const;

function SplitTitle({ title, color }: { title: string; color: string }) {
  const letters = title.split("");

  return (
    <motion.h3
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex flex-wrap justify-center gap-[0.02em] px-6 text-center text-[clamp(2.5rem,7vw,6rem)] font-semibold uppercase leading-[0.95] tracking-tight"
      aria-label={title}
    >
      {letters.map((char, index) => (
        <span key={`${title}-${index}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block"
            style={{ color }}
            variants={{
              hidden: { y: "115%" },
              visible: {
                y: 0,
                transition: {
                  duration: 0.32,
                  delay: index * 0.022,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
              exit: {
                y: "-115%",
                transition: {
                  duration: 0.22,
                  delay: (letters.length - 1 - index) * 0.012,
                  ease: [0.55, 0, 1, 0.45],
                },
              },
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </motion.h3>
  );
}

export function FeaturedProjectsSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-16">
      <DotGrid className="opacity-25" />
      <NoiseOverlay />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
              Selected Work
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Projects that{" "}
              <span className="text-gradient">speak for themselves.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/45">
            A selection of{" "}
            <span className="text-emerald-400/80">production-grade work</span>{" "}
            I&apos;ve designed, engineered, and shipped.
          </p>
        </div>

        <div className="relative">
          {/* Ochi-style giant active title overlay */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center md:flex">
            <AnimatePresence mode="wait">
              {active !== null && (
                <SplitTitle
                  key={FEATURED_PROJECTS[active].title}
                  title={FEATURED_PROJECTS[active].title}
                  color={PROJECT_ACCENTS[active]?.title ?? "#ffffff"}
                />
              )}
            </AnimatePresence>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                accent={PROJECT_ACCENTS[index] ?? PROJECT_ACCENTS[0]}
                active={active === index}
                dimmed={active !== null && active !== index}
                onEnter={() => setActive(index)}
                onLeave={() => setActive(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PROJECT_IMAGES: Record<string, string> = {
  "DEVSCOPE AI": "/devscope.png",
  "ZARIA ATELIER": "/zaria.png",
  "DEHIX BROWSER EXTENSION": "/dehix.png",
  "RESUMEAI MATCHER": "/resumeai.png",
};

function ProjectCard({
  project,
  index,
  accent,
  active,
  dimmed,
  onEnter,
  onLeave,
}: {
  project: Project;
  index: number;
  accent: (typeof PROJECT_ACCENTS)[number];
  active: boolean;
  dimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      animate={{ opacity: dimmed ? 0.35 : 1, filter: dimmed ? "blur(2px)" : "blur(0px)" }}
      onMouseEnter={onEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => {
        if (project.link) {
          window.open(project.link, "_blank", "noopener,noreferrer");
        }
      }}
      className="group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-3xl border border-white/10 transition-[border-color,box-shadow] duration-300 will-change-transform"
      style={
        active
          ? {
              borderColor: accent.border,
              boxShadow: `0 0 70px ${accent.glow}`,
            }
          : undefined
      }
    >
      <div
        ref={ref}
        className="absolute inset-0 scale-105 transition-transform duration-700 ease-out group-hover:scale-111"
      >
        <img
          src={PROJECT_IMAGES[project.title] || ""}
          alt={project.title}
          className="w-full h-full object-cover opacity-45 transition-opacity duration-300 group-hover:opacity-75"
        />
        <div className="absolute inset-0 bg-grid-lines opacity-20" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-95" />

      {/* Project info */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6">
        <div className="translate-y-1 transition-all duration-300 group-hover:translate-y-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-lg font-semibold text-white tracking-tight">{project.title}</p>
              <p
                className="text-xs uppercase tracking-widest text-white/60 transition-colors duration-300"
                style={active ? { color: accent.title } : undefined}
              >
                {project.category}
              </p>
            </div>
            {/* Quick action buttons */}
            <div className="flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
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
                  Demo ↗
                </a>
              )}
            </div>
          </div>

          <p className="mt-2 text-[12px] leading-relaxed text-white/60 line-clamp-2">
            {project.description}
          </p>

          {/* Tags — visible on hover */}
          <div className="mt-3 flex flex-wrap gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/75 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <span className="absolute right-6 top-6 text-xs font-mono font-medium text-white/60 bg-black/40 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-sm">
        {project.year}
      </span>
    </motion.div>
  );
}

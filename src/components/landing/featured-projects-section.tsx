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
  "INSTAINJECT": "/instainject.png",
  "AI DOCUMENT ANALYSIS": "/aidoc.png",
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

      {/* Project info */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div className="translate-y-2 opacity-90 transition-all duration-300 group-hover:translate-y-0">
          <p className="text-lg font-medium text-white">{project.title}</p>
          <p
            className="text-xs uppercase tracking-widest text-white/60 transition-colors duration-300"
            style={active ? { color: accent.title } : undefined}
          >
            {project.category}
          </p>
          {/* Tags — visible on hover */}
          <div className="mt-2 flex flex-wrap gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] text-white/70 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full border bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
          style={active ? { borderColor: accent.border, color: accent.title } : { borderColor: "rgba(255,255,255,0.3)" }}
        >
          ↗
        </span>
      </div>

      <span className="absolute right-6 top-6 text-xs font-medium text-white/60">
        {project.year}
      </span>
    </motion.div>
  );
}

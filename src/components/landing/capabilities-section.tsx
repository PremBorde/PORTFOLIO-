"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CAPABILITY_CARDS, CURRENTLY_EXPLORING } from "@/lib/landing-data";
import { Badge } from "@/components/ui/badge";
import { GridLines, FloatingOrb, NoiseOverlay } from "./decor";

const CARD_ICONS = ["⚡", "🤖", "🗄️", "🛡️", "🧩"] as const;

const CARD_ACCENTS = [
  "from-violet-500/20 to-indigo-500/20",
  "from-amber-500/20 to-orange-500/20",
  "from-emerald-500/20 to-teal-500/20",
  "from-cyan-500/20 to-blue-500/20",
  "from-rose-500/20 to-pink-500/20",
] as const;

const SKILL_TAGS: Record<number, string[]> = {
  0: ["JavaScript", "TypeScript", "Python", "React.js", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Node.js", "Express.js", "FastAPI"],
  1: ["Gemini API", "LangGraph", "LangChain", "RAG", "FAISS", "BM25", "Function Calling", "Prompt Engineering"],
  2: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Prisma", "NextAuth", "Firebase Auth"],
  3: ["Docker", "Prometheus", "Loki", "Grafana", "Git", "GitHub", "Postman", "Vercel"],
  4: ["Plasmo", "Chrome MV3", "REST APIs", "SSE Streaming", "Real-Time Sync"],
};

function TiltCard({
  title,
  description,
  icon,
  accent,
  index,
  className = "",
}: {
  title: string;
  description: string;
  icon: string;
  accent: string;
  index: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]));
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]));

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`group rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-shadow hover:border-white/20 hover:shadow-[0_20px_80px_rgba(255,255,255,0.06)] ${className}`}
    >
      <div
        className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} border border-white/10 text-xl`}
      >
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-semibold text-white">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-white/55">{description}</p>
      {/* Skill tags */}
      <div className="flex flex-wrap gap-1.5">
        {(SKILL_TAGS[index] ?? []).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/40"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function CapabilitiesSection() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-16">
      <GridLines className="opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <FloatingOrb className="left-[10%] top-[20%] h-64 w-64" color="rgba(168,85,247,0.12)" />
      <FloatingOrb className="right-[5%] bottom-[15%] h-80 w-80" color="rgba(34,211,238,0.08)" />
      <NoiseOverlay />
      <div className="relative mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-emerald-400/90"
        >
          What I Build
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-10 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl"
        >
          Five areas where I{" "}
          <span className="text-gradient-warm">deliver value.</span>
        </motion.h2>

        <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
          <TiltCard
            title={CAPABILITY_CARDS[0].title}
            description={CAPABILITY_CARDS[0].description}
            icon={CARD_ICONS[0]}
            accent={CARD_ACCENTS[0]}
            index={0}
            className="md:col-span-3 md:row-span-1"
          />
          <TiltCard
            title={CAPABILITY_CARDS[1].title}
            description={CAPABILITY_CARDS[1].description}
            icon={CARD_ICONS[1]}
            accent={CARD_ACCENTS[1]}
            index={1}
            className="md:col-span-3"
          />
          <TiltCard
            title={CAPABILITY_CARDS[2].title}
            description={CAPABILITY_CARDS[2].description}
            icon={CARD_ICONS[2]}
            accent={CARD_ACCENTS[2]}
            index={2}
            className="md:col-span-2"
          />
          <TiltCard
            title={CAPABILITY_CARDS[3].title}
            description={CAPABILITY_CARDS[3].description}
            icon={CARD_ICONS[3]}
            accent={CARD_ACCENTS[3]}
            index={3}
            className="md:col-span-2"
          />
          <TiltCard
            title={CAPABILITY_CARDS[4].title}
            description={CAPABILITY_CARDS[4].description}
            icon={CARD_ICONS[4]}
            accent={CARD_ACCENTS[4]}
            index={4}
            className="md:col-span-2"
          />
        </div>

        {/* Currently Exploring strip using shadcn Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-4 backdrop-blur-sm"
        >
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Currently Exploring
          </span>
          <div className="flex flex-wrap gap-2">
            {CURRENTLY_EXPLORING.map((topic) => (
              <Badge
                key={topic}
                className="cursor-default border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                {topic}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

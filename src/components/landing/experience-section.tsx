"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { NoiseOverlay, GridLines, FloatingOrb } from "./decor";

// ── Data ────────────────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    role: "Full Stack Intern",
    company: "Dehix",
    mode: "Remote",
    duration: "Jan 2026 – May 2026",
    color: "#6366f1",
    dotColor: "#818cf8",
    achievements: [
      "Built and shipped the ATS Checker, Resume Editor, real-time Chat/Messaging, Notifications, User Profiles, and Dashboards modules",
      "Developed and integrated REST APIs, Firebase authentication/data synchronization, and real-time workflows while debugging frontend and backend systems",
      "Contributed across Frontend, Admin, Backend, and Chrome Extension codebases with 50+ commits and multiple merged pull requests",
    ],
    tech: ["React", "TypeScript", "Node.js", "Firebase", "REST APIs", "Chrome Extension"],
    logo: (
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-bold font-mono shrink-0">
        Dx
      </div>
    ),
  },
  {
    role: "Team Leader & Full-Stack Architect",
    company: "Smart India Hackathon",
    companyDetail: "SIH 2024 & 2025",
    mode: "Team Lead",
    duration: "2024 – 2025",
    color: "#22d3ee",
    dotColor: "#67e8f9",
    achievements: [
      "Led a 5-person engineering team designing and deploying AI-powered full-stack platforms under tight hackathon sprints",
      "Engineered real-time data flows, intuitive React/Next.js interfaces, and REST API integrations connecting backend services to LLMs",
      "Spearheaded technical architecture, code reviews, and live final stage demonstrations",
    ],
    tech: ["React", "Next.js", "Python", "REST APIs", "LLMs"],
    logo: (
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono shrink-0">
        SIH
      </div>
    ),
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Engineering",
    institution: "PCET NMIET, Pune",
    grade: "CGPA: 8.3 / 10",
    duration: "2023 – 2027",
    status: "Ongoing",
    statusColor: "text-emerald-400",
    color: "#34d399",
    logo: (
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold font-mono shrink-0">
        BE
      </div>
    ),
  },
  {
    degree: "HSC – Science (XII)",
    field: "",
    institution: "Dr. D.Y. Patil Junior College",
    grade: "81%",
    duration: "2021 – 2023",
    status: "Completed",
    statusColor: "text-white/30",
    color: "#a78bfa",
    logo: (
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400 text-[10px] font-bold font-mono shrink-0">
        XII
      </div>
    ),
  },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function TagChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-white/40 tracking-wide">
      {label}
    </span>
  );
}

function ColLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/25">
      {children}
    </p>
  );
}

// ── Left Col: Experience Cards ───────────────────────────────────────────────

function ExperienceCard({ item, index }: { item: typeof EXPERIENCES[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex gap-4"
    >
      {/* Timeline dot + spine */}
      <div className="relative flex flex-col items-center pt-1">
        <div
          className="relative z-10 h-2.5 w-2.5 rounded-full shrink-0 ring-2 ring-[#050505] transition-all duration-300 group-hover:scale-125"
          style={{ background: item.dotColor, boxShadow: `0 0 10px ${item.color}66` }}
        />
        {index < EXPERIENCES.length - 1 && (
          <div className="mt-2 w-px flex-1 min-h-[40px] bg-gradient-to-b from-white/12 to-transparent" />
        )}
      </div>

      {/* Card */}
      <div className="mb-6 flex-1 rounded-2xl border border-white/6 bg-white/[0.02] p-5 backdrop-blur-sm transition-all duration-300 hover:border-white/14 hover:bg-white/[0.04] hover:shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
        {/* Header row */}
        <div className="flex items-start gap-3 mb-4">
          {item.logo}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-semibold text-white leading-tight">{item.role}</h3>
                <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                  <span className="text-sm font-medium" style={{ color: item.color }}>{item.company}</span>
                  {item.companyDetail && (
                    <span className="text-[11px] text-white/30">({item.companyDetail})</span>
                  )}
                  <span className="text-white/20">·</span>
                  <span className="text-[11px] text-white/30">{item.mode}</span>
                </div>
              </div>
              <span className="text-[11px] text-white/30 font-mono whitespace-nowrap shrink-0">{item.duration}</span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <ul className="mb-4 space-y-1.5 pl-0">
          {item.achievements.map((ach, i) => (
            <li key={i} className="flex items-start gap-2 text-[13px] text-white/52 leading-relaxed">
              <span className="mt-[5px] h-1.5 w-1.5 rounded-full shrink-0" style={{ background: item.color, opacity: 0.65 }} />
              {ach}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {item.tech.map((t) => <TagChip key={t} label={t} />)}
        </div>
      </div>
    </motion.div>
  );
}

// ── Right Col: Education Cards ───────────────────────────────────────────────

function EducationCard({ item, index }: { item: typeof EDUCATION[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group flex gap-4"
    >
      {/* Timeline dot + spine */}
      <div className="relative flex flex-col items-center pt-1">
        <div
          className="relative z-10 h-2.5 w-2.5 rounded-full shrink-0 ring-2 ring-[#050505] transition-all duration-300 group-hover:scale-125"
          style={{ background: item.color, boxShadow: `0 0 10px ${item.color}55` }}
        />
        {index < EDUCATION.length - 1 && (
          <div className="mt-2 w-px flex-1 min-h-[32px] bg-gradient-to-b from-white/10 to-transparent" />
        )}
      </div>

      {/* Card */}
      <div className="mb-5 flex-1 rounded-2xl border border-white/6 bg-white/[0.02] p-4 backdrop-blur-sm transition-all duration-300 hover:border-white/14 hover:bg-white/[0.04]">
        <div className="flex items-start gap-3">
          {item.logo}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h3 className="text-[13px] font-semibold text-white leading-tight">
                  {item.degree}
                  {item.field && <span className="text-white/40 font-normal"> · {item.field}</span>}
                </h3>
                <p className="text-[12px] mt-0.5 font-medium" style={{ color: item.color }}>{item.institution}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[11px] font-mono text-white/30 leading-none">{item.duration}</p>
                <p className="text-[11px] font-bold text-white/65 mt-0.5">{item.grade}</p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`text-[10px] font-medium ${item.statusColor}`}>{item.status}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Right Col: Achievement + Stats Block ────────────────────────────────────

function AchievementsBlock({ delay }: { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className="mb-6"
    >
      {/* Hackathon wins and leadership */}
      <div className="space-y-3 mb-4">
        <div className="group flex items-center gap-4 rounded-2xl border border-amber-500/15 bg-amber-500/[0.04] p-4 backdrop-blur-sm transition-all duration-300 hover:border-amber-500/25 hover:bg-amber-500/[0.07]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-xl">
            🏆
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white">1st Place – BackForge 2026</p>
            <p className="text-[11px] text-white/40 mt-0.5">Backend Engineering Hackathon Champion</p>
          </div>
        </div>

        <div className="group flex items-center gap-4 rounded-2xl border border-cyan-500/15 bg-cyan-500/[0.04] p-4 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/25 hover:bg-cyan-500/[0.07]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-xl">
            🚀
          </div>
          <div>
            <p className="text-[13px] font-semibold text-white">Team Leader – SIH 2024 &amp; 2025</p>
            <p className="text-[11px] text-white/40 mt-0.5">Led 5-Person Team in Smart India Hackathons</p>
          </div>
        </div>
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { num: "50+", label: "Commits & PRs" },
          { num: "8.3", label: "CGPA" },
          { num: "1st", label: "Hackathon Win" },
        ].map(({ num, label }) => (
          <div
            key={label}
            className="rounded-xl border border-white/6 bg-white/[0.02] p-3 text-center backdrop-blur-sm"
          >
            <p className="text-xl font-bold text-white tracking-tight">{num}</p>
            <p className="mt-0.5 text-[10px] text-white/35 uppercase tracking-wide">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Main Section ─────────────────────────────────────────────────────────────

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={sectionRef} className="relative overflow-hidden px-6 py-16">
      <GridLines className="opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <FloatingOrb className="left-[5%] top-[20%] h-80 w-80" color="rgba(99,102,241,0.07)" />
      <FloatingOrb className="right-[5%] bottom-[20%] h-72 w-72" color="rgba(34,211,238,0.05)" />
      <NoiseOverlay />

      <div className="relative mx-auto max-w-7xl">
        {/* ── Section header ── */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-amber-400/70">
              Career Timeline
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Experience &amp;{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
          </div>
          <p className="text-sm text-white/35 max-w-sm leading-relaxed">
            Building real-world products through internships, hackathons, and continuous learning.
          </p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">

          {/* ── LEFT: Work Experience ── */}
          <div>
            <ColLabel>Work Experience</ColLabel>
            {EXPERIENCES.map((exp, i) => (
              <ExperienceCard key={i} item={exp} index={i} />
            ))}
          </div>

          {/* ── RIGHT: Education + Achievements ── */}
          <div>
            <ColLabel>Achievements</ColLabel>
            <AchievementsBlock delay={0.1} />

            <ColLabel>Education</ColLabel>
            {EDUCATION.map((edu, i) => (
              <EducationCard key={i} item={edu} index={i} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

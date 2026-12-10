"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { GridLines, NoiseOverlay, FloatingOrb } from "./decor";

const HeroScene = dynamic(
  () => import("./hero-scene").then((mod) => mod.HeroScene),
  { ssr: false, loading: () => null }
);

function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function MagneticLetter({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 180, mass: 0.55 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const springRotate = useSpring(rotate, springConfig);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const letterX = rect.left + rect.width / 2;
      const letterY = rect.top + rect.height / 2;
      const dx = e.clientX - letterX;
      const dy = e.clientY - letterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      const threshold = 120; // interaction bubble
      if (distance < threshold) {
        const force = (threshold - distance) / threshold; // 0 to 1
        
        // Pushes away from mouse (strength increases closer to center)
        const pullAngle = Math.atan2(dy, dx);
        const pushDistance = force * 35; // push up to 35px
        
        const targetX = -Math.cos(pullAngle) * pushDistance;
        const targetY = -Math.sin(pullAngle) * pushDistance;
        
        // Slight rotational twist
        const targetRotate = -Math.sin(pullAngle) * force * 15;

        x.set(targetX);
        y.set(targetY);
        rotate.set(targetRotate);
      } else {
        x.set(0);
        y.set(0);
        rotate.set(0);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y, rotate]);

  return (
    <motion.span
      ref={ref}
      style={{ x: springX, y: springY, rotate: springRotate }}
      className={`inline-block select-none will-change-transform ${className || ""}`}
    >
      {children}
    </motion.span>
  );
}

function DeveloperIDE() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me_" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
  ];

  return (
    <div className="flex flex-col border border-white/8 bg-[#0b0b12]/80 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl h-[480px] font-mono text-[11px] text-white/70 select-none">
      {/* Title Bar */}
      <div className="flex items-center justify-between bg-white/[0.04] px-4 py-3 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/[0.01] border-b border-white/5 text-white/40 shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-6 py-3 border-r border-white/5 transition-colors text-[10px] cursor-pointer ${
              activeTab === tab.id
                ? "bg-white/[0.03] text-[#22d3ee] border-b border-b-[#22d3ee] font-semibold"
                : "hover:text-white/70"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Terminal Content */}
      <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 text-left leading-relaxed text-[#a9b1d6] select-text">
        {activeTab === "about" && (
          <div className="space-y-4">
            <div>
              <span className="text-emerald-400">&gt; whoami</span>
              <div className="grid grid-cols-[80px_1fr] gap-x-2 mt-1.5 text-white/80">
                <span className="text-cyan-400">Name</span>
                <span>: Prem Borde</span>
                <span className="text-cyan-400">Role</span>
                <span>: AI &amp; Full-Stack Developer</span>
                <span className="text-cyan-400">Location</span>
                <span>: Pune, Maharashtra, India</span>
                <span className="text-cyan-400">Exploring</span>
                <span>: Google ADK, Multi-Agent Systems, Advanced RAG, FastAPI</span>
                <span className="text-cyan-400">Summary</span>
                <span>: Computer Engineering student at NMIET, Pune (2023–2027) building intelligent, scalable web apps with Full-Stack, Generative AI &amp; Agentic systems.</span>
              </div>
            </div>

            <div>
              <span className="text-emerald-400">&gt; skills --list</span>
              <div className="grid grid-cols-[80px_1fr] gap-x-2 mt-1.5 text-white/80">
                <span className="text-cyan-400">Languages</span>
                <span>: JavaScript, TypeScript, SQL, Python</span>
                <span className="text-cyan-400">Frontend</span>
                <span>: React.js, Next.js, HTML, CSS, Tailwind CSS, Bootstrap</span>
                <span className="text-cyan-400">Backend</span>
                <span>: Node.js, Express.js, FastAPI, REST APIs, Prisma, NextAuth, Firebase Auth</span>
                <span className="text-cyan-400">Databases</span>
                <span>: PostgreSQL, MySQL, MongoDB, SQLite, Redis</span>
                <span className="text-cyan-400">AI &amp; Tools</span>
                <span>: Gemini API, LangGraph, LangChain, Git, GitHub, Docker, Postman, Vercel</span>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-2">
              <span className="text-emerald-400">&gt; always_learning...</span>
              <span className="inline-block w-1.5 h-3 bg-emerald-400 animate-pulse" />
            </div>
          </div>
        )}

        {activeTab === "experience" && (
          <div className="space-y-4">
            <div>
              <span className="text-emerald-400">&gt; cat experience.txt</span>
              <div className="mt-2 space-y-3 text-white/80">
                <div>
                  <div className="flex justify-between text-cyan-400 font-semibold">
                    <span>Full Stack Developer Intern</span>
                    <span className="text-white/40">Jan 2026 – Apr 2026</span>
                  </div>
                  <div className="text-emerald-300 text-[10px]">Dehix · Remote</div>
                  <ul className="list-disc list-inside mt-1 space-y-1 text-white/70 pl-1">
                    <li>Built ATS scoring and resume editing features with Gemini for personalized improvements</li>
                    <li>Delivered profiles, dashboards, real-time messaging &amp; notifications using Firebase Auth and sync</li>
                    <li>Contributed 50+ commits across 4 codebases and multiple merged pull requests</li>
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-2">
                  <div className="flex justify-between text-cyan-400 font-semibold">
                    <span>Achievements &amp; Leadership</span>
                    <span className="text-white/40">2024 – 2026</span>
                  </div>
                  <div className="text-emerald-300 text-[10px]">Hackathons &amp; Production Deployments</div>
                  <ul className="list-disc list-inside mt-1 space-y-1 text-white/70 pl-1">
                    <li>1st Place — BackForge 2026 Backend Engineering Hackathon</li>
                    <li>Team Leader for 5-person team in Smart India Hackathon (SIH 2024 &amp; 2025)</li>
                    <li>Built and deployed multiple AI-powered full-stack applications with LLMs &amp; REST APIs</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-2">
              <span className="text-emerald-400">&gt; _</span>
              <span className="inline-block w-1.5 h-3 bg-cyan-400 animate-pulse" />
            </div>
          </div>
        )}

        {activeTab === "education" && (
          <div className="space-y-4">
            <div>
              <span className="text-emerald-400">&gt; cat education.txt</span>
              <div className="mt-2 space-y-3 text-white/80">
                <div>
                  <div className="flex justify-between text-cyan-400 font-semibold">
                    <span>Bachelor of Engineering</span>
                    <span className="text-white/40">2023 – 2027</span>
                  </div>
                  <div className="text-emerald-300 text-[10px]">Computer Engineering</div>
                  <div className="text-white/70 mt-1 pl-1">
                    PCET NMIET, Pune — Current CGPA: 8.3 / 10
                  </div>
                </div>

                <div className="border-t border-white/5 pt-2">
                  <div className="flex justify-between text-cyan-400 font-semibold">
                    <span>Higher Secondary Certificate (HSC)</span>
                    <span className="text-white/40">2021 – 2023</span>
                  </div>
                  <div className="text-emerald-300 text-[10px]">Science</div>
                  <div className="text-white/70 mt-1 pl-1">
                    Dr. D. Y. Patil Junior College — Score: 81%
                  </div>
                </div>

                <div className="border-t border-white/5 pt-2">
                  <div className="flex justify-between text-cyan-400 font-semibold">
                    <span>Secondary School Certificate (SSC)</span>
                    <span className="text-white/40">2021</span>
                  </div>
                  <div className="text-white/70 mt-1 pl-1">
                    Wisdom English High School — Score: 90.40%
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 mt-2">
              <span className="text-emerald-400">&gt; _</span>
              <span className="inline-block w-1.5 h-3 bg-cyan-400 animate-pulse" />
            </div>
          </div>
        )}

        {activeTab === "certifications" && (
          <div className="space-y-4">
            <div>
              <span className="text-emerald-400">&gt; certifications --show</span>
              <ul className="mt-2 space-y-2 text-white/80 pl-1 list-none">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✔</span>
                  <span>Oracle Cloud Infrastructure — AI Foundations Associate</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✔</span>
                  <span>IBM Skills Network — Prompt Engineering for Everyone</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✔</span>
                  <span>IBM — Artificial Intelligence Fundamentals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">✔</span>
                  <span>AWS Cloud Coursera — Introduction to IT and AWS Cloud</span>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-1 mt-2">
              <span className="text-emerald-400">&gt; _</span>
              <span className="inline-block w-1.5 h-3 bg-cyan-400 animate-pulse" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const webgl = detectWebGL();

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24 lg:py-28">
      {/* Layered background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(99,102,241,0.12),transparent_60%),linear-gradient(180deg,#050505_0%,#080810_100%)]" />
      <GridLines className="opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <FloatingOrb className="left-[15%] top-[20%] h-80 w-80" color="rgba(99,102,241,0.10)" />
      <FloatingOrb className="right-[10%] bottom-[20%] h-72 w-72" color="rgba(34,211,238,0.07)" />
      <FloatingOrb className="left-[60%] top-[60%] h-64 w-64" color="rgba(52,211,153,0.06)" />

      {webgl ? (
        <div className="absolute inset-0 opacity-55">
          <HeroScene />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.10),transparent_40%)]" />
      )}
      <NoiseOverlay />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center lg:grid lg:grid-cols-12 lg:gap-12 text-center lg:text-left">
        
        {/* Left Column — Intro & Credentials */}
        <div id="about" className="scroll-mt-28 flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          {/* Avatar and name/badge layout */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 w-full">
            {/* Glowing Profile Avatar (Square) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative group cursor-pointer w-44 h-44 shrink-0"
            >
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500 opacity-60 blur-md transition-all duration-500 group-hover:opacity-85 group-hover:blur-lg" />
              <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12] shadow-2xl">
                <img
                  src="/prem-profile.jpg"
                  alt="Prem Borde"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Title, Badge, Subtitle & Bio */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
              {/* Opportunities Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-300 backdrop-blur-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Opportunities
              </motion.div>

              {/* Name (PREM BORDE) with Magnetic letters */}
              <div className="mb-2 select-none">
                <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold leading-none tracking-tight uppercase text-white">
                  {Array.from("PREM").map((char, i) => (
                    <MagneticLetter key={`p-${i}`} className="text-white">
                      {char}
                    </MagneticLetter>
                  ))}
                  <span className="inline-block w-[0.25em]" />
                  {Array.from("BORDE").map((char, i) => (
                    <MagneticLetter key={`b-${i}`} className="text-white">
                      {char}
                    </MagneticLetter>
                  ))}
                </h1>
              </div>

              {/* Subtitle */}
              <h2 className="text-lg font-medium leading-tight mb-3">
                AI &amp; Full-Stack{" "}
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  Developer
                </span>
              </h2>

              {/* Bio */}
              <div className="max-w-md border-l-2 border-emerald-500/30 pl-4 py-1 text-left space-y-1.5">
                <p className="text-xs font-medium text-emerald-300/90 tracking-wide">
                  Building intelligent systems. Engineering scalable solutions.
                </p>
                <p className="text-sm leading-relaxed text-white/55">
                  I build intelligent, scalable web applications by combining modern full-stack technologies, Generative AI, and agentic systems.
                </p>
              </div>

              {/* Button Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <a
                  href="#projects"
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all hover:brightness-110"
                >
                  View My Work →
                </a>
                <a
                  href="#contact"
                  className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white/70 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                >
                  Get In Touch
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-white/50 transition-colors group-hover:text-white">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Stats Cards (Horizontal Row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-6"
          >
            {[
              {
                label: "Projects Built",
                value: "10+",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-cyan-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                  </svg>
                )
              },
              {
                label: "Hackathons",
                value: "3+",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-violet-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-.375M16.5 18.75v-3.375C16.5 14.754 16 14.25 15.375 14.25h-.375M9 18.75v-3.375C9 14.754 9.5 14.25 10.125 14.25h.375M9 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.375m9 3.75h-9" />
                  </svg>
                )
              },
              {
                label: "CGPA",
                value: "8.3",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-emerald-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c2.785 0 5.42-.447 7.85-1.282a60.47 60.47 0 00-.49-6.354m-16.5 0a48.536 48.536 0 0116.5 0m-16.5 0L12 14l7.25-3.853m0 0a48.667 48.667 0 01-7.25 8.853m0 0a48.667 48.667 0 01-7.25-8.853M3 17.25V21h3.75L18 9.75l-3.75-3.75L3 17.25z" />
                  </svg>
                )
              },
              {
                label: "Graduation",
                value: "2027",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-amber-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                )
              }
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/5 bg-white/[0.01] p-4 flex flex-col items-center justify-center backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300"
              >
                <div className="mb-1">{stat.icon}</div>
                <p className="text-xl font-bold text-white leading-none mt-1">{stat.value}</p>
                <p className="text-[9px] uppercase tracking-wider text-white/35 mt-1 text-center whitespace-nowrap">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column — Code Workspace / IDE widget */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full mt-12 lg:col-span-5 lg:mt-0"
        >
          <DeveloperIDE />
        </motion.div>

      </div>

      {/* Bottom area: Tech indicator / Scroll prompt */}
      <div className="absolute bottom-6 left-0 right-0 z-10 flex flex-col items-center">
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[9px] uppercase tracking-[0.35em] text-white/40">
            scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-4 w-px bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>

    </section>
  );
}

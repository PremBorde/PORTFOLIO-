"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { NoiseOverlay, GridLines, FloatingOrb } from "./decor";

const CERTIFICATIONS = [
  {
    title: "Oracle Cloud Infrastructure — AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    color: "#ff7a00", // Oracle glowing orange
    glowColor: "rgba(255, 122, 0, 0.12)",
    borderColor: "rgba(255, 122, 0, 0.2)",
    skills: ["Generative AI", "OCI Cloud Services", "Vector Databases", "LLM Integration"],
    credentialId: "OCI-AI-2025",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 21L14.907 18m4.917-4.917a9.02 9.02 0 11-12.728 0M16.347 12H12m0 0V7.653M12 12l3.071 3.071" />
      </svg>
    )
  },
  {
    title: "Transformer Models and BERT",
    issuer: "Udacity",
    year: "2025",
    color: "#00d2ff", // Udacity glowing blue/cyan
    glowColor: "rgba(0, 210, 255, 0.12)",
    borderColor: "rgba(0, 210, 255, 0.2)",
    skills: ["BERT", "Transformer Architectures", "Attention Mechanics", "NLP PyTorch"],
    credentialId: "UD-BERT-2025",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    )
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    year: "2025",
    color: "#5c7cff", // IBM blue
    glowColor: "rgba(92, 124, 255, 0.12)",
    borderColor: "rgba(92, 124, 255, 0.2)",
    skills: ["AI Foundations", "Machine Learning Systems", "Neural Networks", "Ethics in AI"],
    credentialId: "IBM-AI-FUND",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    title: "AWS Cloud Foundations",
    issuer: "Coursera (AWS)",
    year: "2025",
    color: "#ffc837", // AWS orange/yellow
    glowColor: "rgba(255, 200, 55, 0.12)",
    borderColor: "rgba(255, 200, 55, 0.2)",
    skills: ["AWS Cloud Architectures", "IAM / S3 / EC2", "AWS Shared Responsibility", "Cloud Security"],
    credentialId: "AWS-CF-COUR",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    )
  }
];

export function CertificationsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="certifications" className="relative overflow-hidden px-6 py-16 scroll-mt-20">
      <GridLines className="opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <FloatingOrb className="left-[15%] top-[10%] h-72 w-72" color="rgba(168,85,247,0.06)" />
      <FloatingOrb className="right-[10%] bottom-[10%] h-80 w-80" color="rgba(59,130,246,0.05)" />
      <NoiseOverlay />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-violet-400/90">
              Credentials
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Professional{" "}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                Certifications
              </span>
            </h2>
          </div>
          <p className="text-sm text-white/35 max-w-xs leading-relaxed">
            Verified expertise in cloud computing, transformer architectures, and AI foundations.
          </p>
        </motion.div>

        {/* Card Grid */}
        <div ref={containerRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, index) => (
            <CertCard key={index} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CertCard({ cert, index }: { cert: typeof CERTIFICATIONS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -4,
        borderColor: cert.color,
        boxShadow: `0 10px 30px ${cert.glowColor}`,
      }}
      className="group flex flex-col justify-between rounded-2xl border border-white/6 bg-white/[0.02] p-5 backdrop-blur-sm transition-all duration-300"
    >
      <div>
        {/* Top badge header */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 transition-colors duration-300 group-hover:bg-white/[0.04]"
            style={{ color: cert.color }}
          >
            {cert.icon}
          </span>
          <span className="text-[10px] font-semibold text-white/30 uppercase tracking-widest bg-white/[0.03] px-2 py-0.5 rounded-full border border-white/5 font-mono">
            {cert.year}
          </span>
        </div>

        {/* Title & Issuer */}
        <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-white transition-colors duration-300 min-h-[40px] mb-1">
          {cert.title}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: cert.color }}>
          {cert.issuer}
        </p>

        {/* Skill tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {cert.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/6 bg-white/[0.03] px-2 py-0.5 text-[9px] font-medium text-white/35 group-hover:text-white/50 group-hover:border-white/10 transition-colors duration-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer verification info */}
      <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-auto text-[10px] font-mono text-white/20">
        <span>ID: {cert.credentialId}</span>
        <span className="text-emerald-400/80 font-bold tracking-wide uppercase text-[9px] flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Verified
        </span>
      </div>
    </motion.div>
  );
}

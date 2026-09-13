"use client";

import { motion } from "framer-motion";
import { GridLines, FloatingOrb, NoiseOverlay } from "./decor";

const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/PremBorde",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prem-borde-115a92281",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: "portfolio",
    label: "Live Portfolio",
    href: "https://portfolio-sigma-ecru-t3blzakbrl.vercel.app/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:prembordesn4@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
] as const;



export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_55%)]" />
      <GridLines className="opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_65%)]" />
      <FloatingOrb className="left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2" color="rgba(99,102,241,0.12)" />
      <FloatingOrb className="right-10 bottom-10 h-64 w-64" color="rgba(34,211,238,0.08)" />
      <NoiseOverlay />

      <div className="relative mx-auto max-w-7xl">


        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400"
        >
          Get In Touch
        </motion.p>

        <div className="flex flex-col items-start gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-gradient"
            >
              LET&apos;S BUILD
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white/60"
            >
              TOGETHER.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 space-y-2"
            >
              <p className="max-w-lg text-base text-white/45 md:text-lg">
                I&apos;m actively looking for full-time or internship opportunities.
                Whether it&apos;s a full-stack role, AI engineering position, or an
                exciting open-source collaboration — I&apos;d love to talk.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm">
                <a
                  href="tel:+919653309640"
                  className="flex items-center gap-1.5 text-white/40 transition-colors hover:text-white/80"
                >
                  <span>📱</span> +91-9653309640
                </a>
                <span className="text-white/20">·</span>
                <span className="text-white/40">📍 Pune, Maharashtra</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            {/* Primary email CTA */}
            <a
              href="mailto:prembordesn4@gmail.com"
              className="group relative overflow-hidden rounded-2xl border border-violet-500/30 bg-violet-500/10 px-8 py-4 text-center text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-violet-400/60 hover:bg-violet-500/20 hover:shadow-[0_0_40px_rgba(99,102,241,0.25)]"
            >
              <span className="relative z-10">
                Say Hello → prembordesn4@gmail.com
              </span>
            </a>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  target={link.id !== "email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
                  className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/50 backdrop-blur-sm transition-all hover:border-white/30 hover:bg-white/10 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                  aria-label={link.label}
                  title={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
              <span className="ml-2 text-xs text-white/30">Find me online</span>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-12 flex items-center justify-between border-t border-white/5 pt-6"
        >
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Prem Borde · Built with{" "}
            <span className="text-violet-400">Next.js 16</span>,{" "}
            <span className="text-cyan-400">Three.js</span>, &amp;{" "}
            <span className="text-emerald-400">Framer Motion</span> · Pune, India
          </p>
          <a
            href="#"
            className="text-xs text-white/25 transition-colors hover:text-white/60"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </a>
        </motion.div>
      </div>
    </section>
  );
}

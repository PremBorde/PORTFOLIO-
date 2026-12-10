"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GREETINGS = [
  { word: "नमस्ते",    romanized: "Namaste",     lang: "Hindi · India",      rtl: false },
  { word: "Hello",      romanized: null,           lang: "English · Global",   rtl: false },
  { word: "Bonjour",    romanized: null,           lang: "Français · France",  rtl: false },
  { word: "こんにちは", romanized: "Konnichiwa",   lang: "日本語 · Japan",     rtl: false },
  { word: "안녕하세요", romanized: "Annyeong",     lang: "한국어 · Korea",     rtl: false },
  { word: "مرحبا",     romanized: "Marhaba",      lang: "العربية · Arabic",   rtl: true  },
  { word: "你好",       romanized: "Nǐ hǎo",      lang: "中文 · China",       rtl: false },
  { word: "Olá",        romanized: null,           lang: "Português · Brazil", rtl: false },
];

const GLOW_COLORS = [
  "rgba(99,102,241,0.20)",   // indigo  — Namaste
  "rgba(255,255,255,0.09)",  // white   — Hello
  "rgba(96,165,250,0.18)",   // blue    — Bonjour
  "rgba(244,114,182,0.16)",  // pink    — こんにちは
  "rgba(52,211,153,0.16)",   // emerald — 안녕하세요
  "rgba(192,132,252,0.18)",  // purple  — مرحبا
  "rgba(34,211,238,0.16)",   // cyan    — 你好
  "rgba(74,222,128,0.16)",   // green   — Olá
];

// ── Timing constants ─────────────────────────────────────────────────────────
const ENTER_DURATION  = 0.3;   // seconds — word enters (blur → sharp)
const EXIT_DURATION   = 0.22;  // seconds — word exits (sharp → blur)
const HOLD_MS         = 220;   // ms      — fully visible before exit begins
const INITIAL_DELAY   = 150;   // ms      — black screen breathes before first word
const CURTAIN_DURATION = 0.6;  // seconds — curtain lift at the end

// Total ms from index trigger → next index allowed:
// ENTER_DURATION * 1000 + HOLD_MS (the exit happens after this interval)
const STEP_MS = Math.round(ENTER_DURATION * 1000) + HOLD_MS; // ≈ 950 ms per greeting

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [started, setStarted]   = useState(false); // first word hasn't shown yet
  const [index, setIndex]       = useState(0);
  const [exiting, setExiting]   = useState(false); // current word in exit phase
  const [lifting, setLifting]   = useState(false); // curtain going up
  const [progress, setProgress] = useState(0);

  const totalDuration = INITIAL_DELAY + GREETINGS.length * (STEP_MS + Math.round(EXIT_DURATION * 1000));
  const startRef = useRef<number>(0);
  const rafRef   = useRef<number>(0);

  useEffect(() => {
    let cancelled = false;

    const tickProgress = () => {
      const p = Math.min((Date.now() - startRef.current) / totalDuration, 1);
      setProgress(p);
      if (p < 1 && !cancelled) rafRef.current = requestAnimationFrame(tickProgress);
    };

    async function sleep(ms: number) {
      return new Promise<void>((res) => setTimeout(res, ms));
    }

    async function run() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await sleep(0);
        if (cancelled) return;
        setLifting(true);
        onComplete();
        return;
      }
      // ── 1. Initial black-screen breath ────────────────────────────────────
      await sleep(INITIAL_DELAY);
      if (cancelled) return;

      startRef.current = Date.now();
      rafRef.current = requestAnimationFrame(tickProgress);
      setStarted(true);

      // ── 2. Cycle through all greetings ────────────────────────────────────
      for (let i = 0; i < GREETINGS.length; i++) {
        if (cancelled) return;
        setIndex(i);
        setExiting(false);

        // Hold: enter animation completes then word is fully visible for HOLD_MS
        await sleep(STEP_MS);
        if (cancelled) return;

        // Exit phase: trigger exit animation
        setExiting(true);
        await sleep(Math.round(EXIT_DURATION * 1000));
        if (cancelled) return;
      }

      // ── 3. Curtain lift ───────────────────────────────────────────────────
      setLifting(true);
      await sleep(Math.round(CURTAIN_DURATION * 1000) + 100);
      if (!cancelled) onComplete();
    }

    run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const greeting   = GREETINGS[index];
  const glowColor  = GLOW_COLORS[index % GLOW_COLORS.length];
  const showWord   = started && !lifting;

  return (
    <AnimatePresence>
      {!lifting && (
        <motion.div
          key="loader"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: {
              duration: CURTAIN_DURATION,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
        >
          {/* ── Ambient glow — crossfades on language change ────────────── */}
          <AnimatePresence>
            {showWord && (
              <motion.div
                key={`glow-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 1.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse 75% 65% at 50% 50%, ${glowColor}, transparent 65%)`,
                }}
              />
            )}
          </AnimatePresence>

          {/* ── Subtle grid texture ─────────────────────────────────────── */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.010)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.010)_1px,transparent_1px)] bg-[size:60px_60px]" />

          {/* ── "Welcome to my Portfolio" — top center ──────────────────── */}
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-10 text-[11px] uppercase tracking-[0.55em] font-bold bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent select-none drop-shadow-[0_0_12px_rgba(99,102,241,0.25)]"
          >
            Welcome to my Portfolio
          </motion.p>

          {/* ── Main greeting ────────────────────────────────────────────── */}
          <div className="relative flex flex-col items-center gap-5 select-none">
            {/* Word */}
            <AnimatePresence mode="wait">
              {showWord && (
                <motion.div
                  key={greeting.word}
                  initial={{ y: 90, opacity: 0, filter: "blur(24px)", scale: 0.94 }}
                  animate={{
                    y: 0,
                    opacity: exiting ? 0 : 1,
                    filter: exiting ? "blur(24px)" : "blur(0px)",
                    scale: exiting ? 1.06 : 1,
                    transition: exiting
                      ? { duration: EXIT_DURATION, ease: [0.55, 0, 0.85, 0] }
                      : { duration: ENTER_DURATION, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="flex flex-col items-center gap-3"
                  dir={greeting.rtl ? "rtl" : "ltr"}
                >
                  {/* Giant greeting word */}
                  <span
                    className="text-[clamp(3.5rem,13vw,8.5rem)] font-semibold leading-none tracking-tight text-white"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {greeting.word}
                  </span>

                  {/* Romanized pronunciation — for non-latin scripts */}
                  {greeting.romanized && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: exiting ? 0 : 0.35 }}
                      transition={{ duration: 0.5, delay: exiting ? 0 : 0.3 }}
                      className="text-sm font-light tracking-[0.3em] text-white"
                    >
                      {greeting.romanized}
                    </motion.span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Language label — fades in after word settles */}
            <AnimatePresence mode="wait">
              {showWord && (
                <motion.p
                  key={`lang-${index}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: exiting ? 0 : 0.4,
                    y: exiting ? 6 : 0,
                    transition: exiting
                      ? { duration: 0.3 }
                      : { duration: 0.6, delay: 0.4, ease: "easeOut" },
                  }}
                  className="text-[11px] uppercase tracking-[0.45em] text-white"
                >
                  {greeting.lang}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* ── Dot progress bar — bottom centre ────────────────────────── */}
          <div className="absolute bottom-14 flex items-center gap-2">
            {GREETINGS.map((_, i) => (
              <motion.span
                key={i}
                className="rounded-full bg-white"
                animate={{
                  width:   i === index && !exiting ? 24 : 4,
                  height:  i === index && !exiting ? 4  : 3,
                  opacity: i < index ? 0.55 : i === index && !exiting ? 1 : 0.15,
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>

          {/* ── Prem Borde label — bottom left ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="absolute bottom-9 left-8 flex items-center gap-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] tracking-[0.35em] font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent uppercase select-none drop-shadow-[0_0_12px_rgba(34,211,238,0.25)]">
              Prem Borde
            </span>
          </motion.div>

          {/* ── Gradient progress bar — very bottom ─────────────────────── */}
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/[0.04]">
            <motion.div
              className="h-full origin-left"
              style={{
                background: "linear-gradient(90deg, #6366f1 0%, #22d3ee 50%, #34d399 100%)",
              }}
              animate={{ scaleX: progress }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

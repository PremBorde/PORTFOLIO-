"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";

const subscribeTheme = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener("portfolio-theme-change", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("portfolio-theme-change", cb);
  };
};

const getThemeSnapshot = () => localStorage.getItem("portfolio-theme") === "light";
const getServerThemeSnapshot = () => false;

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const isLight = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
  }, [isLight]);

  const toggleTheme = () => {
    const next = !isLight;
    localStorage.setItem("portfolio-theme", next ? "light" : "dark");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const scrollPos = window.scrollY + 300;
      
      const aboutEl = document.getElementById("about");
      const skillsEl = document.getElementById("skills");
      const expEl = document.getElementById("experience");
      const certEl = document.getElementById("certifications");
      const contactEl = document.getElementById("contact");
      
      if (contactEl && scrollPos >= contactEl.offsetTop - 100) {
        setActiveSection("contact");
      } else if (certEl && scrollPos >= certEl.offsetTop - 150) {
        setActiveSection("certifications");
      } else if (skillsEl && scrollPos >= skillsEl.offsetTop - 100) {
        setActiveSection("skills");
      } else if (expEl && scrollPos >= expEl.offsetTop - 100) {
        setActiveSection("experience");
      } else if (aboutEl && window.scrollY > 150) {
        setActiveSection("about");
      } else {
        setActiveSection("home");
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Certifications", href: "#certifications", id: "certifications" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/80 border-b border-white/5 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-1.5 font-mono text-base font-bold tracking-tight">
          <span className="text-emerald-400">&gt;_</span>
          <span className="text-white">PREM</span>
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">BORDE</span>
        </a>

        {/* Center links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`relative text-xs font-medium uppercase tracking-wider transition-colors hover:text-white ${
                activeSection === item.id ? "text-white" : "text-white/40"
              }`}
              onClick={(e) => {
                setActiveSection(item.id);
                const target = document.getElementById(item.id);
                if (target) {
                  e.preventDefault();
                  // Respect Lenis smooth scroll if active
                  if (window.__lenis) {
                    window.__lenis.scrollTo(target, { offset: item.id === "certifications" ? -110 : -90 });
                  } else {
                    target.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <>
                  {/* Cyan line under active item */}
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute -bottom-2.5 left-0 right-0 h-[2px] bg-emerald-400"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                </>
              )}
            </a>
          ))}
        </nav>

        {/* Right side theme toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-white/25 hover:text-white"
          >
            {isLight ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}

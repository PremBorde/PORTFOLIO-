"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { getSiteThemeVars } from "@/lib/style-themes";
import { LoadingScreen } from "./loading-screen";

const HeroSection = dynamic(
  () => import("./hero-section").then((m) => m.HeroSection),
  { ssr: false, loading: () => <section className="min-h-screen bg-[#050505]" /> }
);
import { Navbar } from "./navbar";

const CapabilitiesSection = dynamic(
  () => import("./capabilities-section").then((m) => m.CapabilitiesSection),
  { loading: () => null }
);
const ExperienceSection = dynamic(
  () => import("./experience-section").then((m) => m.ExperienceSection),
  { loading: () => null }
);
const FeaturedProjectsSection = dynamic(
  () =>
    import("./featured-projects-section").then((m) => m.FeaturedProjectsSection),
  { loading: () => null }
);
const CertificationsSection = dynamic(
  () => import("./certifications-section").then((m) => m.CertificationsSection),
  { loading: () => null }
);
const ContactSection = dynamic(
  () => import("./contact-section").then((m) => m.ContactSection),
  { loading: () => null }
);

export function LandingPage() {
  const [loaded, setLoaded] = useState(false);
  const siteVars = useMemo(() => getSiteThemeVars("modern-saas"), []);

  return (
    <>
      {/* Multilingual loading screen — lifts away on completion */}
      <LoadingScreen onComplete={() => setLoaded(true)} />

      <main
        data-style="modern-saas"
        style={siteVars}
        className="relative overflow-x-hidden bg-[#050505] pb-8 text-white transition-[color] duration-500"
        aria-hidden={!loaded}
      >
        {/* Ambient site glow — colour-shifts with active theme */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% -10%, var(--site-glow), transparent 55%)`,
          }}
        />
        <div className="relative z-[1]">
          <Navbar />
          <HeroSection />
          <ExperienceSection />
          <CapabilitiesSection />
          <FeaturedProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </div>
      </main>
    </>
  );
}

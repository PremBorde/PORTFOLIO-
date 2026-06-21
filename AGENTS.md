<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio Context & Implementation Guidelines (Prem Borde)

This document contains key design, architecture, and content guidelines for the personal portfolio of **Prem Borde**.

---

## 1. Project Stack & Architecture
- **Framework**: Next.js 16 (App Router)
- **Runtime & Language**: React 19, TypeScript
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Background Visuals**: React Three Fiber (R3F) particle orbits
- **Theme**: Premium dark aesthetic (base color `#050505`) with curated glassmorphic borders (`border-white/6`), HSL color tokens, and glowing interactive hover effects.

---

## 2. Layout Section Ordering
The page layouts follow a precise vertical order to optimize user experience and logical flow. Any modifications to pages must maintain this order:
1. **Hero Section** (`#home` & `#about`) - Centered name `PREM BORDE`, glowing avatar card, horizontal statistics row, and interactive developer IDE Terminal.
2. **Experience Section** (`#experience`) - 2-column layout. Left: Work Experience with vertical timeline spines and company logos; Right: Achievements stats and Education.
3. **Capabilities Section** (`#skills`) - Bento-style glassmorphic card grids of expertise (Fullstack, AI, Real-time, Web3, Performance).
4. **Featured Projects** (`#projects`) - Grid of cards displaying real high-fidelity UI mockup screenshot images with magnetic offset transitions.
5. **Certifications Section** (`#certifications`) - Glassmorphic 4-card credential grid displaying logos, issue dates, verified labels, and associated skill tags.
6. **Contact Section** (`#contact`) - "Let's build together" CTA, social icons, phone/location info, and copyright footer.

---

## 3. Sticky Navbar & Navigation
- The Navbar (`src/components/landing/navbar.tsx`) uses a scroll-spy implementation that tracks the vertical offsets of sections.
- The item sequence in the Navbar matches the page section order:
  `Home` (Hero) → `About` (Hero) → `Experience` → `Skills` → `Certifications` → `Contact`

---

## 4. Key Assets & Mockups
- **Profile Avatar**: `/prem-profile.jpg` (stored in `public/`)
- **Project Mockup Screenshots** (stored in `public/`):
  - DevScope AI: `/devscope.png`
  - InstaInject: `/instainject.png`
  - AI Document Analysis: `/aidoc.png`
  - ResumeAI Matcher: `/resumeai.png`

---

## 5. Portfolio Owner Profile Data
Keep the information rendered consistent with the following verified credentials:
- **Location**: Pune, Maharashtra, India
- **Education**: Bachelor of Engineering (Computer Engineering) at PCET NMIET, Pune (2023 - 2027) | Current CGPA: 8.3/10.
- **Experience**:
  - *Dehix* (Software Development Intern): Resume editor, Gemini AI resume analysis, Firebase real-time synchronization, TypeScript APIs.
  - *Edunet Foundation (IBM SkillsBuild)* (AI & Cloud Intern): ResumeAI matching engine, vector embeddings search, ATS pipeline.
- **Achievements**: 1st Place at BackForge 2026 Backend Engineering Hackathon; Team Leader at Smart India Hackathon (SIH 2025).
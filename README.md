# Prem Borde — Premium Technical Portfolio

> **Elevating Hook**: An AI-native web application showcasing advanced real-time developer metrics, robust WebGL/3D integrations, and interactive UI experiences. Engineered as a high-fidelity personal portfolio demonstrating expertise in modern full-stack development, agentic LLM pipelines, and fluid responsive design.

---

## 🛠️ Curated Stack & Architecture

- **Framework**: Next.js 16 (App Router)
- **Runtime & Language**: React 19, TypeScript
- **Styling**: TailwindCSS v4 with custom glassmorphic variables
- **Animations**: Framer Motion (leveraging springs and letter-level magnetic physics)
- **Background Visuals**: React Three Fiber (R3F) for interactive particle orbit dynamics
- **Theme**: Premium dark aesthetic (base color `#050505`) with curated glassmorphic borders (`border-white/6`), HSL color tokens, and glowing hover interactions.

---

## 📂 Layout Section Ordering

The landing page follows a precise vertical order to optimize user experience and logical flow:

1. **Hero Section (`#home` & `#about`)**
   - Centered headline name `PREM BORDE` using magnetic letters.
   - Glowing avatar card containing the developer profile picture.
   - Horizontal statistics row presenting project metrics, CGPA, and hackathon scores.
   - Interactive developer IDE Terminal widget showcasing real-time `whoami`, `experience`, `education`, and `certifications` commands.
2. **Experience Section (`#experience`)**
   - 2-Column layout.
   - **Left Column**: Work Experience vertical timeline spines detailing internship roles at *Dehix* and *Edunet Foundation (IBM)*.
   - **Right Column**: Academic credentials and hackathon achievements.
3. **Capabilities Section (`#skills`)**
   - Bento-style glassmorphic card grids of expert skill areas:
     - **Fullstack Engineering**: Next.js, React, Node.js, FastAPI.
     - **AI & LLM Integration**: Gemini API, RAG, FAISS Vector search.
     - **Real-time Systems**: Firebase synchronization, WebSockets, Redis.
     - **Web3 & DeFi Frontend**: MetaMask, DeFi integrations, session keys.
     - **Performance Optimization**: Redis caching, bundle splitting, API streaming.
4. **Featured Projects (`#projects`)**
   - Offset grid displaying mockup screenshot images with magnetic transition states:
     - **DevScope AI**: Developer GitHub analytics platform with 30-day roadmaps.
     - **InstaInject**: Decentralized trading frontend with session keys and 1-click execution.
     - **AI Document Analysis**: RAG pipeline for querying documents using FAISS and Gemini.
     - **ResumeAI Matcher**: Semantic resume matching engine with ATS scoring algorithms.
5. **Certifications Section (`#certifications`)**
   - Glassmorphic 4-card credential grid with verified labels and credential IDs:
     - Oracle Cloud Infrastructure — AI Foundations Associate (2025)
     - Udacity — Transformer Models and BERT (2025)
     - IBM SkillsBuild — Artificial Intelligence Fundamentals (2025)
     - Coursera (AWS) — AWS Cloud Foundations (2025)
6. **Contact Section (`#contact`)**
   - "Let's build together" Call To Action.
   - Social icon links, phone, location (Pune, India), and copyright footer.

---

## ⚡ Setup & Installation

Follow these steps to run the portfolio locally on your machine:

1. **Install Dependencies:**
   Ensure Node.js is installed, then run:
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env.local` file in the root directory and add any necessary keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **Access the Application:**
   Open [http://localhost:3000](http://localhost:3000)

## Architecture & Route Breakdown

### `/` — The Landing Experience
Refactored from a bloated 8-section layout into a highly focused, 4-section premium storytelling flow:
1. **Hero**: 3D interactive canvas (React Three Fiber) with hardware-accelerated Framer Motion entrance animations.
2. **Problem/Solution Statement**: Clear, concise value proposition highlighting the shift from a blank page to a comprehensive blueprint.
3. **Pipeline Visualization**: Interactive component demonstrating the agentic multi-stage generation.
4. **Call to Action**: Direct, frictionless entry into the `/generate` pipeline.

### `/generate` — The Core Engine
Features an intelligent **Demo Mode / Live Mode** architecture designed to optimize for varying user constraints (e.g., recruiter review vs. actual generation).

- **Demo Mode (Showcase Default)**: Instantly delivers a cached, pristine, ultra-detailed pre-baked blueprint. Bypasses network latency and LLM generation time, providing an immediate, impressive demonstration of the platform's capabilities to save recruiters and tech leads valuable time.
- **Live Mode**: Executes the real-time, agentic multi-stage pipeline using `gemini-2.0-flash`.

### Technical Deep Dive (Recruiter UX)
Embedded throughout the application are dedicated "Technical Deep Dive" overlay components. These toggles expose the underlying engineering decisions directly within the UI context, highlighting:
- 3D canvas optimizations and frame rate management.
- Complex state management handling the multi-stage generation process.
- API streaming and chunking strategies.

## The Intelligent Prompt Matrix & Backend Pipeline Strategy

Rather than relying on a single, massive, and fragile zero-shot prompt, the backend utilizes an **Agentic Multi-Stage Pipeline**:

1. **Intake & Classification**: Analyzes user inputs (Role, Skill Level, Focus, Style, Personality) to define the optimal blueprint schema.
2. **Structural Generation**: Drafts the high-level architecture (PRD, App Flow, Tech Stack).
3. **Deep Elaboration**: Parallel streams expand on Database design, API routing, and Roadmap details.
4. **Design DNA Synthesis**: Formulates the aesthetic guidelines, animation blueprint, and prompt pack based on the user's selected Style and Personality.

*This approach guarantees more deterministic, structured, and comprehensive outputs compared to standard monolithic prompting, drastically reducing hallucination rates.*

## Production Readiness & System Optimization Notes

*How I engineered around performance bottlenecks and technical debt:*

- **Eliminated Animation Redundancy**: Dropped GSAP in favor of pure Framer Motion. This reduced the main bundle size, simplified the component lifecycle, and prevented animation conflict loops, particularly when interacting with Lenis smooth scrolling.
- **WebGL Frame Budgeting**: The React Three Fiber canvas is optimized to suspend rendering when scrolled out of the viewport (via `IntersectionObserver`), drastically reducing CPU/GPU overhead and preserving battery life.
- **API Response Streaming**: Implemented Edge-compatible streaming responses for the `gemini-2.0-flash` endpoints, ensuring the UI remains responsive and provides immediate visual feedback during Live Mode generation.
- **Aggressive Caching Strategy**: Demo Mode utilizes static generation and memory caching to guarantee sub-100ms Time to First Byte (TTFB) for critical showcase scenarios.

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
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Performance & Optimization Notes

- **WebGL Frame Budgeting**: The React Three Fiber viewport suspends rendering and halts loop execution automatically when scrolled out of view to preserve system resources and battery life.
- **Framer Motion Transition Profiles**: Customized cubic-bezier springs reduce visual lag during hover interactions and scroll spy tracking.
- **Next.js Asset Optimization**: High-fidelity image mockups (`/devscope.png`, `/instainject.png`, etc.) are lazy-loaded dynamically to ensure sub-second initial load speeds.

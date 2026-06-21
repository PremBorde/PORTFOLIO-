# PromtForgeAi: Intelligent Blueprint Generation Architecture

> **Elevating Hook**: An AI-native web application showcasing advanced real-time generation pipelines, robust 3D/WebGL integration, and intelligent caching strategies. Engineered as a high-impact technical portfolio piece demonstrating proficiency in modern frontend optimization, agentic workflows, and premium interactive experiences.

## Curated Stack

*A lean, purpose-driven stack optimized for performance and maintainability, intentionally avoiding dependency bloat.*

- **Core**: Next.js 15+ (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **AI / LLM**: Gemini API (`gemini-2.0-flash`) via an agentic multi-stage pipeline
- **WebGL / 3D**: React Three Fiber (for optimized, non-blocking hero background rendering)
- **Animation & Scrolling**: Framer Motion + Lenis 
  *(Engineered out GSAP to eliminate animation redundancy, opting for pure Framer Motion to leverage declarative React APIs and smaller bundle sizes while ensuring buttery 60fps scrolling).*

## Repository & Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_key_here
   ```

3. **Development Server:**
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

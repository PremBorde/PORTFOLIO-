import { GoogleGenerativeAI } from "@google/generative-ai";
import type { GenerateRequest } from "./blueprint-types";
import { blueprintResponseSchema } from "./blueprint-schema";
import { validateBlueprint } from "./validate-blueprint";

const PERSONALITY_GUIDE: Record<GenerateRequest["personality"], string> = {
  professional:
    "Use a concise, executive tone. No slang. Focus on clarity and deliverables.",
  mentor:
    "Use an encouraging mentor tone. Explain why choices matter in plain language.",
  friendly:
    "Use a warm, approachable tone. Keep it practical and supportive.",
  sarcastic:
    "Use witty, intelligent sarcasm that still delivers value. Never childish. Reframe unrealistic scope into a realistic MVP.",
  "brutally-honest":
    "Be direct and unsentimental. Call out scope creep and weak assumptions.",
};

function buildPrompt(input: GenerateRequest): string {
  return `You are PromtForgeAi, an expert product architect.

Generate a complete project blueprint for this idea: "${input.idea}"

User profile:
- Role: ${input.role}
- Skill level: ${input.skill}
- Focus: ${input.focus}
- Preferred design style: ${input.style}
- Personality mode: ${input.personality}

Adaptation rules:
1. Match tech stack complexity to skill level (${input.skill}).
2. Emphasize ${input.focus === "design" ? "design system, UX, and visual direction" : input.focus === "functionality" ? "architecture, APIs, and data models" : "balanced design and engineering"}.
3. Shape designDna around the "${input.style}" aesthetic.
4. Tone: ${PERSONALITY_GUIDE[input.personality]}
5. Include promptPack entries for: ChatGPT, Claude, Cursor, Lovable, Bolt, v0, Stitch, Windsurf.
6. Roadmap must cover exactly 4 weeks with actionable tasks.
7. Be specific to the idea — no generic filler.

Return valid JSON matching the schema exactly.`;
}

export async function generateBlueprint(input: GenerateRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: blueprintResponseSchema,
      temperature: 0.8,
    },
  });

  const result = await model.generateContent(buildPrompt(input));
  const text = result.response.text();

  if (!text) {
    throw new Error("Empty response from Gemini.");
  }

  return validateBlueprint(JSON.parse(text));
}

import type { Blueprint } from "./blueprint-types";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function validateBlueprint(data: unknown): Blueprint {
  const raw = (data ?? {}) as Record<string, unknown>;
  const prd = (raw.prd ?? {}) as Record<string, unknown>;
  const appFlow = (raw.appFlow ?? {}) as Record<string, unknown>;
  const database = (raw.database ?? {}) as Record<string, unknown>;
  const api = (raw.api ?? {}) as Record<string, unknown>;
  const roadmap = (raw.roadmap ?? {}) as Record<string, unknown>;
  const designDna = (raw.designDna ?? {}) as Record<string, unknown>;
  const animationBlueprint = (raw.animationBlueprint ?? {}) as Record<
    string,
    unknown
  >;

  return {
    prd: {
      problemStatement: asString(prd.problemStatement, "Problem statement pending."),
      targetUsers: asStringArray(prd.targetUsers),
      features: asStringArray(prd.features),
      successMetrics: asStringArray(prd.successMetrics),
    },
    appFlow: {
      steps: asStringArray(appFlow.steps),
    },
    techStack: Array.isArray(raw.techStack)
      ? raw.techStack.map((group) => {
          const g = group as Record<string, unknown>;
          return {
            category: asString(g.category, "General"),
            items: Array.isArray(g.items)
              ? g.items.map((item) => {
                  const i = item as Record<string, unknown>;
                  return {
                    name: asString(i.name, "Tool"),
                    rationale: asString(i.rationale, "Recommended for this project."),
                  };
                })
              : [],
          };
        })
      : [],
    database: {
      tables: Array.isArray(database.tables)
        ? database.tables.map((table) => {
            const t = table as Record<string, unknown>;
            return {
              name: asString(t.name, "table"),
              fields: Array.isArray(t.fields)
                ? t.fields.map((field) => {
                    const f = field as Record<string, unknown>;
                    return {
                      name: asString(f.name, "id"),
                      type: asString(f.type, "uuid"),
                    };
                  })
                : [],
            };
          })
        : [],
      relations: asStringArray(database.relations),
    },
    api: {
      endpoints: Array.isArray(api.endpoints)
        ? api.endpoints.map((endpoint) => {
            const e = endpoint as Record<string, unknown>;
            return {
              path: asString(e.path, "/api"),
              method: asString(e.method, "GET"),
              payload: asString(e.payload, "{}"),
              response: asString(e.response, "{}"),
            };
          })
        : [],
    },
    roadmap: {
      weeks: Array.isArray(roadmap.weeks)
        ? roadmap.weeks.map((week, index) => {
            const w = week as Record<string, unknown>;
            return {
              week: typeof w.week === "number" ? w.week : index + 1,
              title: asString(w.title, `Week ${index + 1}`),
              tasks: asStringArray(w.tasks),
            };
          })
        : [],
    },
    promptPack: Array.isArray(raw.promptPack)
      ? raw.promptPack.map((entry) => {
          const p = entry as Record<string, unknown>;
          return {
            tool: asString(p.tool, "Cursor"),
            prompt: asString(p.prompt, "Build the MVP step by step."),
          };
        })
      : [],
    designDna: {
      colorPalette: asStringArray(designDna.colorPalette),
      typography: asString(designDna.typography, "Inter / system sans"),
      spacingRules: asString(designDna.spacingRules, "8px base grid"),
      componentSystem: asString(designDna.componentSystem, "Card-based UI"),
      layoutStructure: asString(designDna.layoutStructure, "Sidebar + content"),
      uiReferences: asStringArray(designDna.uiReferences),
      animationSuggestions: asStringArray(designDna.animationSuggestions),
    },
    animationBlueprint: {
      heroAnimation: asString(animationBlueprint.heroAnimation),
      cardAnimation: asString(animationBlueprint.cardAnimation),
      scrollEffects: asString(animationBlueprint.scrollEffects),
      parallax: asString(animationBlueprint.parallax),
      gsapSequences: asString(animationBlueprint.gsapSequences),
      lenisSmoothScroll: asString(animationBlueprint.lenisSmoothScroll),
      threeDUsage: asString(animationBlueprint.threeDUsage),
      microInteractions: asString(animationBlueprint.microInteractions),
      loadingStates: asString(animationBlueprint.loadingStates),
    },
  };
}

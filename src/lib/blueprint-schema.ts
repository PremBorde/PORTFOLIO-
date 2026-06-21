import { SchemaType, type ResponseSchema } from "@google/generative-ai";

export const blueprintResponseSchema: ResponseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    prd: {
      type: SchemaType.OBJECT,
      properties: {
        problemStatement: { type: SchemaType.STRING },
        targetUsers: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        features: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        successMetrics: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      },
      required: ["problemStatement", "targetUsers", "features", "successMetrics"],
    },
    appFlow: {
      type: SchemaType.OBJECT,
      properties: {
        steps: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      },
      required: ["steps"],
    },
    techStack: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          category: { type: SchemaType.STRING },
          items: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                name: { type: SchemaType.STRING },
                rationale: { type: SchemaType.STRING },
              },
              required: ["name", "rationale"],
            },
          },
        },
        required: ["category", "items"],
      },
    },
    database: {
      type: SchemaType.OBJECT,
      properties: {
        tables: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              name: { type: SchemaType.STRING },
              fields: {
                type: SchemaType.ARRAY,
                items: {
                  type: SchemaType.OBJECT,
                  properties: {
                    name: { type: SchemaType.STRING },
                    type: { type: SchemaType.STRING },
                  },
                  required: ["name", "type"],
                },
              },
            },
            required: ["name", "fields"],
          },
        },
        relations: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      },
      required: ["tables", "relations"],
    },
    api: {
      type: SchemaType.OBJECT,
      properties: {
        endpoints: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              path: { type: SchemaType.STRING },
              method: { type: SchemaType.STRING },
              payload: { type: SchemaType.STRING },
              response: { type: SchemaType.STRING },
            },
            required: ["path", "method", "payload", "response"],
          },
        },
      },
      required: ["endpoints"],
    },
    roadmap: {
      type: SchemaType.OBJECT,
      properties: {
        weeks: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              week: { type: SchemaType.NUMBER },
              title: { type: SchemaType.STRING },
              tasks: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            },
            required: ["week", "title", "tasks"],
          },
        },
      },
      required: ["weeks"],
    },
    promptPack: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          tool: { type: SchemaType.STRING },
          prompt: { type: SchemaType.STRING },
        },
        required: ["tool", "prompt"],
      },
    },
    designDna: {
      type: SchemaType.OBJECT,
      properties: {
        colorPalette: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        typography: { type: SchemaType.STRING },
        spacingRules: { type: SchemaType.STRING },
        componentSystem: { type: SchemaType.STRING },
        layoutStructure: { type: SchemaType.STRING },
        uiReferences: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        animationSuggestions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
      },
      required: [
        "colorPalette",
        "typography",
        "spacingRules",
        "componentSystem",
        "layoutStructure",
        "uiReferences",
        "animationSuggestions",
      ],
    },
    animationBlueprint: {
      type: SchemaType.OBJECT,
      properties: {
        heroAnimation: { type: SchemaType.STRING },
        cardAnimation: { type: SchemaType.STRING },
        scrollEffects: { type: SchemaType.STRING },
        parallax: { type: SchemaType.STRING },
        gsapSequences: { type: SchemaType.STRING },
        lenisSmoothScroll: { type: SchemaType.STRING },
        threeDUsage: { type: SchemaType.STRING },
        microInteractions: { type: SchemaType.STRING },
        loadingStates: { type: SchemaType.STRING },
      },
      required: [
        "heroAnimation",
        "cardAnimation",
        "scrollEffects",
        "parallax",
        "gsapSequences",
        "lenisSmoothScroll",
        "threeDUsage",
        "microInteractions",
        "loadingStates",
      ],
    },
  },
  required: [
    "prd",
    "appFlow",
    "techStack",
    "database",
    "api",
    "roadmap",
    "promptPack",
    "designDna",
    "animationBlueprint",
  ],
};

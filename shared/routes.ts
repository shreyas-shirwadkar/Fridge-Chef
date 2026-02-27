import { z } from "zod";
import { recipes, generateRecipeRequestSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
};

export const api = {
  recipes: {
    list: {
      method: "GET" as const,
      path: "/api/recipes" as const,
      responses: {
        200: z.array(z.custom<typeof recipes.$inferSelect>()),
      },
    },
    generate: {
      method: "POST" as const,
      path: "/api/recipes/generate" as const,
      input: generateRecipeRequestSchema,
      responses: {
        201: z.custom<typeof recipes.$inferSelect>(),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type RecipeResponse = z.infer<typeof api.recipes.list.responses[200]>[0];
export type GenerateRecipeInput = z.infer<typeof api.recipes.generate.input>;

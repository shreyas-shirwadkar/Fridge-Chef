import { pgTable, serial, text, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  ingredients: jsonb("ingredients").notNull(), // will store an array of strings
  instructions: text("instructions").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertRecipeSchema = createInsertSchema(recipes).omit({
  id: true,
  createdAt: true,
});

export type Recipe = typeof recipes.$inferSelect;
export type InsertRecipe = z.infer<typeof insertRecipeSchema>;

// API request to generate a recipe
export const generateRecipeRequestSchema = z.object({
  availableIngredients: z.string().min(1, "Please provide at least one ingredient"),
});

export type GenerateRecipeRequest = z.infer<typeof generateRecipeRequestSchema>;

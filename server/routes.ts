import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

// Replit AI Integrations setup
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.recipes.list.path, async (req, res) => {
    try {
      const allRecipes = await storage.getRecipes();
      res.json(allRecipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      res.status(500).json({ message: "Failed to fetch recipes" });
    }
  });

  app.post(api.recipes.generate.path, async (req, res) => {
    try {
      const input = api.recipes.generate.input.parse(req.body);
      
      const prompt = `You are a creative chef. The user has the following ingredients in their fridge: ${input.availableIngredients}. 
Generate a delicious and creative recipe using some or all of these ingredients. You can assume they have basic pantry staples (salt, pepper, oil, water, etc).
Respond with a JSON object in the following format:
{
  "title": "Name of the dish",
  "ingredients": ["1 cup ingredient A", "2 tbsp ingredient B"],
  "instructions": "Step 1... Step 2..."
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error("No content received from AI");

      const generatedRecipe = JSON.parse(content);

      const recipe = await storage.createRecipe({
        title: generatedRecipe.title,
        ingredients: generatedRecipe.ingredients,
        instructions: generatedRecipe.instructions,
      });

      res.status(201).json(recipe);
    } catch (err) {
      console.error("Error generating recipe:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to generate recipe" });
    }
  });

  // Seed data function to populate empty database
  const allRecipes = await storage.getRecipes();
  if (allRecipes.length === 0) {
    console.log("Seeding database with initial recipes...");
    await storage.createRecipe({
      title: "Rustic Tomato & Onion Tart",
      ingredients: ["2 large tomatoes, sliced", "1 red onion, caramelized", "1 sheet puff pastry", "Olive oil", "Salt and pepper"],
      instructions: "1. Preheat oven to 400°F (200°C).\n2. Roll out the puff pastry on a baking sheet.\n3. Layer the caramelized onions and tomato slices.\n4. Drizzle with olive oil, salt, and pepper.\n5. Bake for 20-25 minutes until pastry is golden."
    });
    
    await storage.createRecipe({
      title: "Simple Garlic Herb Pasta",
      ingredients: ["8 oz pasta", "4 cloves garlic, minced", "1/4 cup fresh herbs (parsley/basil)", "Parmesan cheese", "Olive oil"],
      instructions: "1. Cook pasta according to package instructions.\n2. In a pan, sauté garlic in olive oil until fragrant.\n3. Toss pasta in the garlic oil.\n4. Garnish with fresh herbs and parmesan cheese."
    });
  }

  return httpServer;
}

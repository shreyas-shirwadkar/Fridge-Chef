import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

// Helper function to log and throw validation errors
function parseResponse<T>(schema: any, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw new Error(`Invalid response format from ${label}`);
  }
  return result.data;
}

export function useRecipes() {
  return useQuery({
    queryKey: [api.recipes.list.path],
    queryFn: async () => {
      const res = await fetch(api.recipes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch recipes");
      const data = await res.json();
      return parseResponse<typeof api.recipes.list.responses[200]._type>(
        api.recipes.list.responses[200],
        data,
        "recipes.list"
      );
    },
  });
}

export function useGenerateRecipe() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (ingredients: string) => {
      const input = api.recipes.generate.input.parse({ availableIngredients: ingredients });
      
      const res = await fetch(api.recipes.generate.path, {
        method: api.recipes.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
        credentials: "include",
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || "Failed to generate recipe");
      }

      const data = await res.json();
      return parseResponse<typeof api.recipes.generate.responses[201]._type>(
        api.recipes.generate.responses[201],
        data,
        "recipes.generate"
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.recipes.list.path] });
      toast({
        title: "Magnifique!",
        description: "The chef has prepared your recipe.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Apologies",
        description: error.message || "The kitchen is currently overwhelmed.",
      });
    },
  });
}

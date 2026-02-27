import { useState } from "react";
import { useGenerateRecipe } from "@/hooks/use-recipes";
import { ChefHat, UtensilsCrossed } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function IngredientForm() {
  const [ingredients, setIngredients] = useState("");
  const generateMutation = useGenerateRecipe();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) return;
    generateMutation.mutate(ingredients, {
      onSuccess: () => setIngredients(""),
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-16 relative">
      {/* Decorative Menu Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-2 text-primary">
          <div className="h-px w-16 bg-primary/40"></div>
          <UtensilsCrossed size={20} className="opacity-80" />
          <div className="h-px w-16 bg-primary/40"></div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3 italic">
          What is in your pantry?
        </h2>
        <p className="font-body text-foreground/80 italic text-lg max-w-lg mx-auto leading-relaxed">
          List the ingredients at your disposal, and our executive chef shall craft a bespoke recipe exclusively for you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10">
        <div className="bg-card shadow-2xl shadow-primary/5 p-6 md:p-8 rounded-sm menu-border">
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            disabled={generateMutation.isPending}
            placeholder="e.g., Two fresh eggs, a handful of spinach, half an onion, some leftover Gruyère cheese, and a splash of milk..."
            className="w-full bg-background border-none focus:ring-0 resize-none h-32 text-lg font-body p-4 rounded-sm placeholder:text-muted-foreground/60 shadow-inner"
          />
          
          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              disabled={!ingredients.trim() || generateMutation.isPending}
              className="
                group relative overflow-hidden px-8 py-4 font-display text-lg tracking-wider uppercase font-semibold
                bg-primary text-primary-foreground 
                disabled:opacity-70 disabled:cursor-not-allowed
                transition-all duration-300 ease-out hover:shadow-lg hover:shadow-primary/20
                rounded-sm
              "
            >
              <div className="absolute inset-0 border border-primary-foreground/30 m-1"></div>
              <span className="relative flex items-center gap-3">
                {generateMutation.isPending ? (
                  <>
                    <ChefHat className="animate-bounce" size={24} />
                    Consulting the Chef...
                  </>
                ) : (
                  <>
                    Commission a Dish
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </form>

      {/* Loading overlay for the whole form area to add atmosphere */}
      <AnimatePresence>
        {generateMutation.isPending && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-sm"
          >
            <div className="text-center p-6 bg-card menu-border shadow-xl">
              <ChefHat className="mx-auto text-primary animate-pulse mb-4" size={48} />
              <p className="font-display italic text-xl text-primary">
                Developing flavor profiles...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

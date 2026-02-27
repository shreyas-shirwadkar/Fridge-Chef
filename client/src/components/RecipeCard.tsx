import { motion } from "framer-motion";
import { type Recipe } from "@shared/routes"; // Note: actually imported from schema, but using the type directly
import { Flame, Clock, ScrollText } from "lucide-react";

interface RecipeCardProps {
  recipe: {
    id: number;
    title: string;
    ingredients: unknown; // z.jsonb -> any, we will cast to string[]
    instructions: string;
    createdAt: string | Date | null;
  };
  index: number;
}

export function RecipeCard({ recipe, index }: RecipeCardProps) {
  // Ensure ingredients is an array of strings
  const ingredientsList = Array.isArray(recipe.ingredients) 
    ? recipe.ingredients 
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="bg-card shadow-xl shadow-black/5 w-full max-w-3xl mx-auto rounded-sm overflow-hidden"
    >
      <div className="menu-border m-2 p-6 md:p-10 relative">
        {/* Decorative corner accents */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t border-l border-primary/40"></div>
        <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-primary/40"></div>
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b border-l border-primary/40"></div>
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b border-r border-primary/40"></div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1 border border-primary/20 rounded-full text-primary text-xs font-display tracking-widest uppercase mb-4">
            <Flame size={12} />
            <span>House Special</span>
            <Flame size={12} />
          </div>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            {recipe.title}
          </h3>
          <div className="menu-divider"></div>
        </div>

        {/* Ingredients Section */}
        <div className="mb-8">
          <h4 className="font-display text-xl text-primary italic mb-4 flex items-center gap-2">
            <ScrollText size={18} />
            The Ingredients
          </h4>
          <ul className="space-y-2">
            {ingredientsList.map((ingredient, i) => (
              <li key={i} className="flex items-baseline font-body text-foreground/90 text-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-3 flex-shrink-0"></span>
                <span className="leading-relaxed">{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions Section */}
        <div>
          <h4 className="font-display text-xl text-primary italic mb-4 flex items-center gap-2">
            <Clock size={18} />
            The Preparation
          </h4>
          <div className="font-body text-foreground/90 text-lg leading-loose whitespace-pre-wrap">
            {recipe.instructions}
          </div>
        </div>

        {/* Footer/Stamp */}
        <div className="mt-12 text-center pt-8 border-t border-dashed border-border/60">
          <p className="font-display text-sm text-muted-foreground uppercase tracking-widest">
            Bon Appétit
          </p>
        </div>
      </div>
    </motion.div>
  );
}

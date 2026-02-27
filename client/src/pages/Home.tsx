import { IngredientForm } from "@/components/IngredientForm";
import { RecipeCard } from "@/components/RecipeCard";
import { useRecipes } from "@/hooks/use-recipes";
import { Utensils } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: recipes, isLoading, error } = useRecipes();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Grand Header */}
        <header className="text-center mb-16 mt-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-black text-primary mb-4 tracking-tight drop-shadow-sm">
              L'Auberge du Réfrigérateur
            </h1>
            <div className="flex items-center justify-center gap-4 text-foreground/60 mb-6">
              <span className="block w-24 h-px bg-foreground/20"></span>
              <span className="font-display uppercase tracking-[0.3em] text-sm">Est. 2025</span>
              <span className="block w-24 h-px bg-foreground/20"></span>
            </div>
          </motion.div>
        </header>

        {/* Main Interaction Area */}
        <IngredientForm />

        {/* History / Menu */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl text-foreground font-bold italic mb-4">
              Our Culinary Repertoire
            </h2>
            <div className="menu-divider max-w-xs mx-auto"></div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-primary">
              <Utensils className="animate-spin mb-4 opacity-50" size={32} />
              <p className="font-display italic text-xl">Retrieving the archives...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-destructive font-body bg-destructive/10 rounded-sm border border-destructive/20 max-w-2xl mx-auto">
              <p>Alas, we could not retrieve the menu at this time.</p>
            </div>
          ) : recipes && recipes.length > 0 ? (
            <div className="space-y-16 flex flex-col items-center">
              {/* Note: Sort descending by ID/creation to show newest first */}
              {[...recipes].reverse().map((recipe, index) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 opacity-60">
              <p className="font-display text-2xl italic text-foreground mb-2">The menu is currently empty.</p>
              <p className="font-body text-foreground">Submit your ingredients above to inspire our first dish.</p>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}

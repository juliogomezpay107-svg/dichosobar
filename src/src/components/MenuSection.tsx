import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menu";
import { Badge } from "@/components/ui/badge";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-primary mb-4">Nuestra Propuesta</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6">La Carta</h3>
          <p className="text-muted-foreground font-light">
            Platos diseñados para compartir y disfrutar. Utilizamos ingredientes frescos de proveedores locales para garantizar la máxima calidad en cada bocado.
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 relative ${
                activeCategory === category 
                  ? "text-primary font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeCategoryIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-4xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid gap-8 md:grid-cols-2"
            >
              {filteredItems.map((item) => (
                <div key={item.id} className="group border-b border-border/50 pb-6 last:border-0 md:[&:nth-last-child(-n+2)]:border-0">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="text-xl font-serif text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-lg text-muted-foreground font-light ml-4">
                      {item.price || "—"}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-muted-foreground text-sm font-light mb-3 leading-relaxed pr-8">
                      {item.description}
                    </p>
                  )}
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <Badge 
                          key={tag} 
                          variant="outline" 
                          className="border-primary/30 text-primary/80 text-xs font-light tracking-wide rounded-none px-2 py-0.5"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="text-center mt-16">
          <p className="text-xs text-muted-foreground uppercase tracking-widest">
            Precios aproximados: 10–20 € por persona
          </p>
        </div>
      </div>
    </section>
  );
}

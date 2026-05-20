import { motion } from "framer-motion";
import { MENU_ITEMS } from "@/data/menu";
import { Star } from "lucide-react";

export default function Featured() {
  const featuredIds = ["m5", "m1", "m6", "m3", "m4"];
  const featuredItems = featuredIds.map(id => MENU_ITEMS.find(item => item.id === id)).filter(Boolean);

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm uppercase tracking-widest text-primary mb-4 flex items-center">
              <Star className="h-4 w-4 mr-2" /> Los Imprescindibles
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground">Platos Estrella</h3>
          </div>
          <p className="text-muted-foreground font-light max-w-sm md:text-right">
            Nuestros clásicos más aclamados, aquellos por los que nuestros clientes vuelven una y otra vez.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background border border-border p-8 group hover:border-primary/50 transition-colors duration-500 flex flex-col h-full"
            >
              <div className="mb-4">
                <span className="text-primary/40 font-serif text-5xl opacity-50 block mb-2 group-hover:text-primary/60 transition-colors">0{index + 1}</span>
                <h4 className="text-2xl font-serif text-foreground mb-3">{item?.name}</h4>
                <p className="text-muted-foreground font-light text-sm leading-relaxed flex-grow">
                  {item?.description}
                </p>
              </div>
              <div className="mt-auto pt-6 border-t border-border/50 flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest text-primary">{item?.category}</span>
                <span className="text-muted-foreground">—</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

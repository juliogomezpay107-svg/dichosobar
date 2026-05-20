import { REVIEWS } from "@/data/reviews";
import { Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Auto scroll
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center space-x-2 bg-background border border-border px-4 py-2 mb-6">
            <span className="font-bold text-foreground">5,0</span>
            <div className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-muted-foreground text-sm font-light">· 321 reseñas en Google</span>
          </div>
          <h2 className="text-4xl font-serif text-foreground">Lo que dicen de nosotros</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {REVIEWS.map((review) => (
                <div key={review.id} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] px-4">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-background p-8 md:p-12 border border-border text-center h-full flex flex-col justify-center"
                  >
                    <div className="flex justify-center text-primary mb-6">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current mx-1" />
                      ))}
                    </div>
                    <p className="text-xl md:text-2xl font-serif text-foreground mb-8 italic leading-relaxed">
                      "{review.text}"
                    </p>
                    <p className="text-sm uppercase tracking-widest text-muted-foreground font-medium">
                      — {review.author}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 flex items-center justify-center bg-background border border-border text-foreground hover:text-primary transition-colors z-10 hidden md:flex"
          >
            ←
          </button>
          <button 
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 flex items-center justify-center bg-background border border-border text-foreground hover:text-primary transition-colors z-10 hidden md:flex"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

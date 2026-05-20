import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, MapPin, Phone } from "lucide-react";
import { CONSTANTS } from "@/lib/constants";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden"
    >
      {/* Real restaurant photo as background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://res.cloudinary.com/dmuxgamms/image/upload/v1779287302/Screenshot_17_ofzab6.png"
          alt="Dichoso restaurante"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay so text remains legible */}
        <div className="absolute inset-0 bg-background/75" />
        {/* Gradient fade to solid at bottom so the scroll indicator reads cleanly */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Noise Texture Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />

      {/* Main content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 tracking-tight leading-tight">
            Sabores que <br />
            <span className="text-primary italic font-light">sorprenden</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-12 font-light"
        >
          Cocina contemporánea, producto cuidado y una experiencia gastronómica diferente en Mairena del Aljarafe.
        </motion.p>

        {/* CTA Buttons — two primary + two ghost, never wrapping over the scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl mb-28"
        >
          <Button
            onClick={() => scrollToSection("menu")}
            variant="outline"
            data-testid="button-ver-carta"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none px-8 py-6 text-sm tracking-widest uppercase w-full sm:w-auto"
          >
            Ver carta
          </Button>
          <Button
            onClick={() => scrollToSection("reservas")}
            data-testid="button-reservar-mesa"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 py-6 text-sm tracking-widest uppercase w-full sm:w-auto"
          >
            Reservar mesa
          </Button>
          <a
            href={`tel:${CONSTANTS.phone}`}
            data-testid="link-llamar"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-sm tracking-wider uppercase px-4 py-3 border border-transparent hover:border-primary/30"
          >
            <Phone className="h-4 w-4 shrink-0" />
            Llamar
          </a>
          <a
            href={CONSTANTS.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            data-testid="link-como-llegar"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-sm tracking-wider uppercase px-4 py-3 border border-transparent hover:border-primary/30 whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0" />
            Cómo llegar
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator — always at the very bottom, separated from buttons by mb-28 above */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={() => scrollToSection("nosotros")}
        aria-label="Descubrir más"
        data-testid="button-scroll-down"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-primary transition-colors">
          Descubrir
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary h-5 w-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}

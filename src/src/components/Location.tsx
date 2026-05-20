import { motion } from "framer-motion";
import { CONSTANTS } from "@/lib/constants";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-primary mb-4">Dónde encontrarnos</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground">Ubicación y Horario</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background border border-border p-8 flex flex-col items-center text-center"
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <h4 className="font-serif text-xl mb-4">Dirección</h4>
            <p className="text-muted-foreground font-light mb-6">
              Av. de los Descubrimientos, 11<br />
              41927 Mairena del Aljarafe<br />
              Sevilla
            </p>
            <Button asChild variant="outline" className="mt-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none">
              <a href={CONSTANTS.googleMapsUrl} target="_blank" rel="noreferrer">
                Cómo llegar
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background border border-border p-8 flex flex-col items-center text-center"
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <h4 className="font-serif text-xl mb-4">Horario</h4>
            <ul className="text-muted-foreground font-light mb-6 space-y-2 w-full">
              <li className="flex justify-between border-b border-border/50 pb-2">
                <span>Lunes y Martes</span>
                <span>Cerrado</span>
              </li>
              <li className="flex justify-between border-b border-border/50 pb-2">
                <span>Miércoles a Sábado</span>
                <span>13:00 - 16:30<br/>20:00 - 24:00</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Domingo</span>
                <span>13:00 - 17:00</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-background border border-border p-8 flex flex-col items-center text-center"
          >
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <h4 className="font-serif text-xl mb-4">Contacto</h4>
            <p className="text-muted-foreground font-light mb-6">
              Para reservas de grupos grandes o eventos privados.
            </p>
            <div className="mt-auto space-y-4 w-full">
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none">
                <a href={`tel:${CONSTANTS.phone}`}>
                  Llamar {CONSTANTS.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full border-border rounded-none">
                <a href={CONSTANTS.whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 w-full h-[400px] border border-border grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        >
          <iframe 
            src={CONSTANTS.googleMapsUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Dichoso"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}

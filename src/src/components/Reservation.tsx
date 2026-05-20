import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CONSTANTS } from "@/lib/constants";
import { Phone } from "lucide-react";

export default function Reservation() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Reserva solicitada",
        description: "Hemos recibido tu solicitud. Te contactaremos pronto para confirmar.",
        duration: 5000,
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="reservas" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-primary mb-4">Asegura tu sitio</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Reservar mesa</h3>
            <p className="text-muted-foreground font-light mb-8 text-lg">
              Debido a nuestro aforo limitado, recomendamos reservar con antelación. Para mesas de más de 10 personas o eventos privados, por favor contáctanos por teléfono.
            </p>
            
            <div className="bg-card p-8 border border-border mt-8">
              <h4 className="font-serif text-xl mb-4">¿Prefieres llamar?</h4>
              <p className="text-muted-foreground font-light mb-6">
                Estaremos encantados de atenderte personalmente.
              </p>
              <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none py-6">
                <a href={`tel:${CONSTANTS.phone}`}>
                  <Phone className="mr-2 h-4 w-4" /> {CONSTANTS.phoneDisplay}
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-border p-6 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Fecha</label>
                  <Input type="date" required className="bg-background border-border rounded-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Hora</label>
                  <Select required>
                    <SelectTrigger className="bg-background border-border rounded-none">
                      <SelectValue placeholder="Selecciona la hora" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="13:00">13:00</SelectItem>
                      <SelectItem value="13:30">13:30</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="14:30">14:30</SelectItem>
                      <SelectItem value="15:00">15:00</SelectItem>
                      <SelectItem value="15:30">15:30</SelectItem>
                      <SelectItem value="16:00">16:00</SelectItem>
                      <SelectItem value="20:00">20:00</SelectItem>
                      <SelectItem value="20:30">20:30</SelectItem>
                      <SelectItem value="21:00">21:00</SelectItem>
                      <SelectItem value="21:30">21:30</SelectItem>
                      <SelectItem value="22:00">22:00</SelectItem>
                      <SelectItem value="22:30">22:30</SelectItem>
                      <SelectItem value="23:00">23:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Personas</label>
                <Select required>
                  <SelectTrigger className="bg-background border-border rounded-none">
                    <SelectValue placeholder="Número de comensales" />
                  </SelectTrigger>
                  <SelectContent>
                    {[...Array(10)].map((_, i) => (
                      <SelectItem key={i+1} value={(i+1).toString()}>
                        {i+1} {i === 0 ? 'persona' : 'personas'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Nombre completo</label>
                <Input type="text" placeholder="Ej. Juan Pérez" required className="bg-background border-border rounded-none" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Teléfono</label>
                <Input type="tel" placeholder="Ej. 600 000 000" required className="bg-background border-border rounded-none" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Comentarios (Opcional)</label>
                <Textarea 
                  placeholder="Alergias, peticiones especiales..." 
                  className="bg-background border-border rounded-none resize-none"
                  rows={3}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none py-6 text-base tracking-wider uppercase mt-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Confirmar reserva"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

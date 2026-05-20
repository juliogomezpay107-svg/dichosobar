import { CONSTANTS } from "@/lib/constants";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif text-primary mb-6">Dichoso</h2>
            <p className="text-muted-foreground font-light max-w-sm mb-8 leading-relaxed">
              Dichoso — Cocina contemporánea en Mairena del Aljarafe. Elevando lo cotidiano a través del producto, la técnica y la pasión por la gastronomía.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif text-foreground mb-6">Enlaces</h4>
            <ul className="space-y-3 font-light text-sm text-muted-foreground">
              <li><a href="#hero" className="hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#menu" className="hover:text-primary transition-colors">Carta</a></li>
              <li><a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a></li>
              <li><a href="#reservas" className="hover:text-primary transition-colors">Reservas</a></li>
              <li><a href="#contacto" className="hover:text-primary transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif text-foreground mb-6">Contacto</h4>
            <ul className="space-y-4 font-light text-sm text-muted-foreground">
              <li>
                <span className="block text-foreground mb-1">Dirección</span>
                Av. de los Descubrimientos, 11<br />41927 Mairena del Aljarafe
              </li>
              <li>
                <span className="block text-foreground mb-1">Teléfono</span>
                <a href={`tel:${CONSTANTS.phone}`} className="hover:text-primary transition-colors">
                  {CONSTANTS.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-foreground mb-1">Email</span>
                <a href={`mailto:${CONSTANTS.email}`} className="hover:text-primary transition-colors">
                  {CONSTANTS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground font-light">
          <p>&copy; {new Date().getFullYear()} Dichoso Restaurante. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

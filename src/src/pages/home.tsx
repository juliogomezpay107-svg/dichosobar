import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuSection from "@/components/MenuSection";
import Featured from "@/components/Featured";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Reservation from "@/components/Reservation";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function Home() {
  useEffect(() => {
    document.title = "Dichoso | Restaurante en Mairena del Aljarafe";
    
    // Add meta description for SEO
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'Cocina contemporánea, producto cuidado y una experiencia gastronómica diferente en Mairena del Aljarafe. Reserva tu mesa en Dichoso.');
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Featured />
        <Gallery />
        <Reviews />
        <Reservation />
        <Location />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

import { motion } from "framer-motion";
import { Utensils, Star, Flame, Heart, Coffee } from "lucide-react";

const PHOTO_URL = "https://res.cloudinary.com/dmuxgamms/image/upload/v1779289197/Screenshot_24_qkmz4s.png";

export default function About() {
  const highlights = [
    { icon: <Utensils className="h-5 w-5 text-primary" />, title: "Cocina contemporánea", desc: "Recetas tradicionales reinventadas con técnicas modernas." },
    { icon: <Star className="h-5 w-5 text-primary" />, title: "Producto de calidad", desc: "Seleccionamos los mejores ingredientes de temporada." },
    { icon: <Flame className="h-5 w-5 text-primary" />, title: "Arroces", desc: "Nuestra especialidad, elaborados al momento con mimo." },
    { icon: <Heart className="h-5 w-5 text-primary" />, title: "Tapas creativas", desc: "Pequeños bocados llenos de sabor y originalidad." },
    { icon: <Coffee className="h-5 w-5 text-primary" />, title: "Atención excelente", desc: "Un servicio cercano y profesional para hacerte sentir en casa." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="nosotros" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">

        {/* Top row: text left, photo right */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-primary mb-4">Nuestra Filosofía</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Elevando lo cotidiano</h3>
            <div className="space-y-6 text-muted-foreground font-light text-lg">
              <p>
                En Dichoso, creemos que la buena mesa es un arte que debe compartirse. Nacimos con la visión de traer a Mairena del Aljarafe una propuesta gastronómica que desafiara lo convencional sin perder el respeto por nuestras raíces.
              </p>
              <p>
                Cada plato de nuestra carta es el resultado de horas de experimentación, buscando el equilibrio perfecto entre sabor, textura y presentación. Desde nuestros aclamados arroces hasta el ya famoso steak tartar en tuétano, todo está pensado para sorprender.
              </p>
              <p className="italic text-foreground border-l-2 border-primary pl-4 py-2 mt-8">
                "No solo damos de comer; creamos momentos para recordar en torno a una mesa."
              </p>
            </div>
          </motion.div>

          {/* Single photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[420px] lg:h-[500px] overflow-hidden"
          >
            <img
              src={PHOTO_URL}
              alt="Dichoso restaurante"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 border border-primary/20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent px-6 py-5">
              <p className="text-xs uppercase tracking-widest text-primary">Dichoso · Mairena del Aljarafe</p>
            </div>
          </motion.div>
        </div>

        {/* Highlights grid below */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-12 border-t border-border"
        >
          {highlights.map((item, index) => (
            <motion.div key={index} variants={itemVariants} className="flex flex-col space-y-3">
              <div className="h-11 w-11 rounded-full bg-background border border-border flex items-center justify-center shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-lg font-serif text-foreground">{item.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

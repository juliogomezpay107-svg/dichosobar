import { motion } from "framer-motion";

const images = [
  {
    label: "Steak tartar en tuétano",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288305/Screenshot_18_v4uea5.png",
    className: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    label: "Ambiente",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288371/Screenshot_19_rwy5fo.png",
    className: "col-span-1",
  },
  {
    label: "Croquetas de setas",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288848/Screenshot_20_virgor.png",
    className: "col-span-1",
  },
  {
    label: "Arroces",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288783/Screenshot_21_qz9mjz.png",
    className: "col-span-1",
  },
  {
    label: "Presentación",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288781/Screenshot_23_lnlp6t.png",
    className: "col-span-1",
  },
  {
    label: "Sándwich de cecina",
    src: "https://res.cloudinary.com/dmuxgamms/image/upload/v1779288782/Screenshot_22_yr9v7t.png",
    className: "col-span-1 md:col-span-2",
  },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-widest text-primary mb-4">Experiencia Visual</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground">Galería</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[220px] md:auto-rows-[260px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative group overflow-hidden bg-card ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Label — visible on hover */}
              <div className="absolute inset-0 flex items-end p-5 md:p-7">
                <span className="text-white font-serif text-base md:text-xl translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 drop-shadow-lg">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

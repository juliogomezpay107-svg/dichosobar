export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string | null;
  tags: string[];
  category: string;
}

export const MENU_CATEGORIES = [
  "Entrantes",
  "Tapas",
  "Arroces",
  "Principales",
  "Especialidades",
  "Postres",
  "Bebidas"
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Croquetas de setas",
    description: "Crujientes por fuera, melosas por dentro, con intenso sabor a setas de temporada.",
    price: null,
    tags: ["Casero", "Popular"],
    category: "Entrantes"
  },
  {
    id: "m2",
    name: "Croquetas de jamón",
    description: "Nuestra receta tradicional con jamón ibérico de bellota.",
    price: null,
    tags: ["Casero"],
    category: "Entrantes"
  },
  {
    id: "m3",
    name: "Sándwich de cecina",
    description: "En pan brioche tostado con mantequilla, queso fundido y cecina de León.",
    price: null,
    tags: ["Recomendado"],
    category: "Tapas"
  },
  {
    id: "m4",
    name: "Tortilla",
    description: "Tortilla de patatas hecha al momento, con cebolla caramelizada.",
    price: null,
    tags: ["Casero"],
    category: "Tapas"
  },
  {
    id: "m5",
    name: "Steak tartar en tuétano",
    description: "Corte de solomillo cortado a cuchillo, servido sobre hueso de tuétano asado.",
    price: null,
    tags: ["Recomendado", "Especialidad"],
    category: "Especialidades"
  },
  {
    id: "m6",
    name: "Arroces y Paella",
    description: "Elaborados al momento con caldos caseros y el mejor producto (Mín. 2 personas).",
    price: null,
    tags: ["Recomendado"],
    category: "Arroces"
  },
  {
    id: "m7",
    name: "Carrillada",
    description: "Estofada a baja temperatura al vino tinto, con puré de patata trufado.",
    price: null,
    tags: ["Especialidad"],
    category: "Principales"
  },
  {
    id: "m8",
    name: "Filete tártaro",
    description: "Clásico steak tartar preparado en mesa al gusto del comensal.",
    price: null,
    tags: ["Especialidad"],
    category: "Principales"
  },
  {
    id: "m9",
    name: "Tarta de queso",
    description: "Tarta de queso fluida con un toque de queso azul.",
    price: null,
    tags: ["Recomendado"],
    category: "Postres"
  },
  {
    id: "m10",
    name: "Torrija caramelizada",
    description: "Torrija de pan brioche con helado de vainilla.",
    price: null,
    tags: ["Popular"],
    category: "Postres"
  },
  {
    id: "m11",
    name: "Vinos Seleccionados",
    description: "Consulta nuestra carta de vinos con referencias nacionales e internacionales.",
    price: null,
    tags: [],
    category: "Bebidas"
  }
];

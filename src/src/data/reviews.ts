export interface Review {
  id: string;
  text: string;
  author: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    id: "r1",
    text: "Tapas muy ricas, cerveza helada y camareros muy amables.",
    author: "María G.",
    rating: 5
  },
  {
    id: "r2",
    text: "Lo que más me ha gustado han sido los arroces y las croquetas de setas.",
    author: "Carlos R.",
    rating: 5
  },
  {
    id: "r3",
    text: "La comida está increíble, el steak tartar en tuétano está delicioso.",
    author: "Elena P.",
    rating: 5
  },
  {
    id: "r4",
    text: "Comida de calidad y camareros amabilísimos. Lo mejor el sándwich de cecina.",
    author: "Antonio V.",
    rating: 5
  }
];

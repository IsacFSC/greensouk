export type Category = "suplementos" | "chas" | "granel" | "paes" | "temperos";

export interface Product {
  id: number;
  name: string;
  price: string;
  category: Category;
  image: string;
  description: string;
  unit?: string;
  badge?: string;
}

export const categories: {
  value: Category | "todos";
  label: string;
  emoji: string;
}[] = [
  { value: "todos", label: "Todos", emoji: "🌿" },
  { value: "suplementos", label: "Suplementos & Vitaminas", emoji: "💊" },
  { value: "chas", label: "Chás Naturais", emoji: "🍃" },
  { value: "granel", label: "Produtos a Granel", emoji: "🌾" },
  { value: "paes", label: "Pães Árabes & Integrais", emoji: "🫓" },
  { value: "temperos", label: "Temperos a Granel", emoji: "🌶️" },
];

export const products: Product[] = [
  // Suplementos & Vitaminas
  {
    id: 1,
    name: "Vitamina C 1000mg",
    price: "R$ 34,90",
    category: "suplementos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Vitamina C pura em cápsulas. Fortalece a imunidade e age como antioxidante.",
    unit: "pote 60 cápsulas",
    badge: "Mais Vendido",
  },
  {
    id: 2,
    name: "Spirulina Orgânica",
    price: "R$ 42,00",
    category: "suplementos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Superalimento rico em proteínas, vitaminas e minerais essenciais.",
    unit: "pote 120 cápsulas",
  },
  {
    id: 3,
    name: "Ômega 3 – Fish Oil",
    price: "R$ 38,50",
    category: "suplementos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Óleo de peixe com EPA e DHA. Saúde cardiovascular e cerebral.",
    unit: "pote 90 cápsulas",
  },
  {
    id: 4,
    name: "Magnésio Dimalato",
    price: "R$ 29,90",
    category: "suplementos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Magnésio de alta absorção. Reduz cansaço, melhora o sono e alivia tensões musculares.",
    unit: "pote 60 cápsulas",
  },
  {
    id: 5,
    name: "Vitamina D3 + K2",
    price: "R$ 45,00",
    category: "suplementos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Combinação ideal para absorção de cálcio, saúde óssea e sistema imune.",
    unit: "pote 30 cápsulas",
    badge: "Destaque",
  },

  // Chás Naturais
  {
    id: 6,
    name: "Chá Verde Premium",
    price: "R$ 18,90",
    category: "chas",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Folhas selecionadas de chá verde. Antioxidante, auxilia no metabolismo.",
    unit: "100g",
    badge: "Novo",
  },
  {
    id: 7,
    name: "Chá de Camomila",
    price: "R$ 14,50",
    category: "chas",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Flor de camomila seca. Calmante natural, excelente para o sono e digestão.",
    unit: "50g",
  },
  {
    id: 8,
    name: "Chá de Hibisco",
    price: "R$ 16,00",
    category: "chas",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Flores de hibisco seco. Auxilia na pressão arterial e possui ação diurética.",
    unit: "100g",
  },
  {
    id: 9,
    name: "Chá de Gengibre & Limão",
    price: "R$ 19,90",
    category: "chas",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Blend refrescante com gengibre e raspas de limão. Anti-inflamatório natural.",
    unit: "80g",
    badge: "Favorito",
  },
  {
    id: 10,
    name: "Erva-Mate Chimarrão",
    price: "R$ 22,00",
    category: "chas",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Erva-mate selecionada, sabor suave e levemente amargo. Energizante natural.",
    unit: "250g",
  },

  // Granel
  {
    id: 11,
    name: "Aveia em Flocos",
    price: "R$ 8,90",
    category: "granel",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Aveia fina ideal para mingau, vitaminas e receitas saudáveis.",
    unit: "por 100g",
    badge: "Mais Vendido",
  },
  {
    id: 12,
    name: "Granola Artesanal",
    price: "R$ 12,90",
    category: "granel",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Granola crocante com frutas secas, mel e sementes. Rica em fibras e nutrientes.",
    unit: "por 100g",
  },
  {
    id: 13,
    name: "Castanha do Pará",
    price: "R$ 15,00",
    category: "granel",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Castanha do Pará in natura, fonte de selênio, nutriente essencial para o organismo.",
    unit: "por 100g",
  },
  {
    id: 14,
    name: "Linhaça Dourada",
    price: "R$ 6,50",
    category: "granel",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Linhaça dourada rica em ômega 3 e fibras. Ótima para a saúde intestinal.",
    unit: "por 100g",
  },
  {
    id: 15,
    name: "Mix de Sementes",
    price: "R$ 11,00",
    category: "granel",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Blend de chia, linhaça, gergelim e girassol. Nutritivo e versátil.",
    unit: "por 100g",
    badge: "Novo",
  },

  // Pães
  {
    id: 16,
    name: "Pão Árabe Tradicional",
    price: "R$ 12,90",
    category: "paes",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Pão árabe fininho, macio e versátil. Ideal para esfihas, wraps e acompanhamentos.",
    unit: "pacote 10 unidades",
    badge: "Mais Vendido",
  },
  {
    id: 17,
    name: "Pão Integral Artesanal",
    price: "R$ 16,90",
    category: "paes",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Pão integral feito com farinha integral, linhaça e aveia. Alto em fibras.",
    unit: "unidade 400g",
  },
  {
    id: 18,
    name: "Pão de Centeio",
    price: "R$ 19,90",
    category: "paes",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Pão de centeio com sabor inconfundível. Baixo índice glicêmico e muita fibra.",
    unit: "unidade 350g",
  },
  {
    id: 19,
    name: "Pão de Fermentação Natural",
    price: "R$ 24,00",
    category: "paes",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Pão sourdough artesanal de fermentação lenta. Mais saboroso e digestivo.",
    unit: "unidade 500g",
    badge: "Artesanal",
  },

  // Temperos
  {
    id: 20,
    name: "Tempero Árabe",
    price: "R$ 9,90",
    category: "temperos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Blend aromático de especiarias típicas da culinária árabe. Perfeito para assados.",
    unit: "por 100g",
    badge: "Especial",
  },
  {
    id: 21,
    name: "Cúrcuma em Pó",
    price: "R$ 11,50",
    category: "temperos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Cúrcuma pura moída na hora. Anti-inflamatório natural, cor e sabor intensos.",
    unit: "por 100g",
  },
  {
    id: 22,
    name: "Chimichurri Caseiro",
    price: "R$ 13,00",
    category: "temperos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Chimichurri aromático, ideal para carnes, frango e legumes grelhados.",
    unit: "por 100g",
    badge: "Favorito",
  },
  {
    id: 23,
    name: "Pimenta do Reino",
    price: "R$ 8,50",
    category: "temperos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Pimenta do reino preta moída fina. Realça sabores e possui propriedades digestivas.",
    unit: "por 100g",
  },
  {
    id: 24,
    name: "Alecrim Seco",
    price: "R$ 7,90",
    category: "temperos",
    image:
      "https://images.unsplash.com/photo-1548504773-429e84f586d2?w=500&h=500&fit=crop&q=80",
    description:
      "Alecrim seco aromático. Aroma inconfundível para assados, massas e molhos.",
    unit: "por 50g",
  },
];

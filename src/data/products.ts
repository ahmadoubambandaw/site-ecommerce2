export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAt: number;
  rating: number;
  sold: number;
  image: string;
  swatch: string;
  description: string;
};

/**
 * Visuels produits locaux : les fichiers vivent dans public/products/.
 * Remplacer un fichier suffit a changer la photo du produit.
 */
const img = (seed: string) => `/products/${seed}.jpg`;

export const products: Product[] = [
  {
    id: "p1",
    slug: "detangling-comb-set",
    name: "Detangling Comb Set",
    brand: "TS Hair",
    category: "coiffure",
    price: 11.99,
    compareAt: 14.99,
    rating: 4.8,
    sold: 3400,
    image: img("comb-set"),
    swatch: "#111114",
    description:
      "Set professionnel de 5 pieces : peignes demelants et brosses pour cheveux naturels, boucles ou perruques.",
  },
  {
    id: "p2",
    slug: "styling-mousse",
    name: "Styling Mousse",
    brand: "TS Hair",
    category: "coiffure",
    price: 13.59,
    compareAt: 16.99,
    rating: 4.7,
    sold: 5100,
    image: img("mousse"),
    swatch: "#f3c1d6",
    description:
      "Mousse coiffante tenue forte : definition des boucles, volume et brillance sans effet collant.",
  },
  {
    id: "p3",
    slug: "lace-glue",
    name: "Lace Glue (Extreme Hold)",
    brand: "TS Hair",
    category: "perruques",
    price: 10.19,
    compareAt: 11.99,
    rating: 4.9,
    sold: 6300,
    image: img("lace-glue"),
    swatch: "#e8e4dc",
    description:
      "Colle pour lace frontale, tenue extreme longue duree, resistante a la transpiration.",
  },
  {
    id: "p4",
    slug: "lace-melting-spray",
    name: "Lace Melting Spray",
    brand: "TS Hair",
    category: "perruques",
    price: 11.99,
    compareAt: 14.99,
    rating: 4.8,
    sold: 4700,
    image: img("melting-spray"),
    swatch: "#2b1f2e",
    description:
      "Spray fondant pour perruque : adhere la lace au front sans traces blanches.",
  },
  {
    id: "p5",
    slug: "edge-control",
    name: "Edge Control",
    brand: "TS Hair",
    category: "coiffure",
    price: 8.49,
    compareAt: 9.99,
    rating: 4.7,
    sold: 3900,
    image: img("edge-control"),
    swatch: "#15100f",
    description:
      "Gel coiffant pour baby hair : fixation souple, tenue 24 h, fini non gras.",
  },
  {
    id: "p6",
    slug: "satin-bonnet",
    name: "Satin Sleep Bonnet",
    brand: "TS Hair",
    category: "accessoires",
    price: 6.74,
    compareAt: 8.99,
    rating: 4.9,
    sold: 2800,
    image: img("bonnet"),
    swatch: "#e7b6c8",
    description:
      "Bonnet de nuit en satin double couche : protege les cheveux et garde la coiffure intacte.",
  },
  {
    id: "p7",
    slug: "argan-hair-oil",
    name: "Argan Hair Oil",
    brand: "TS Hair",
    category: "soins",
    price: 11.99,
    compareAt: 14.99,
    rating: 4.8,
    sold: 4100,
    image: img("argan-oil"),
    swatch: "#d8a534",
    description:
      "Huile d'argan pure : nourrit, scelle les pointes et apporte de la brillance.",
  },
  {
    id: "p8",
    slug: "electric-hot-comb",
    name: "Electric Hot Comb",
    brand: "TS Hair",
    category: "appareils",
    price: 16.97,
    compareAt: 19.99,
    rating: 4.6,
    sold: 2700,
    image: img("hot-comb"),
    swatch: "#3a3a3d",
    description:
      "Peigne chauffant electrique a temperature reglable pour lisser les racines.",
  },
  {
    id: "p9",
    slug: "silk-pillowcase",
    name: "Silk Pillowcase",
    brand: "TS Hair",
    category: "accessoires",
    price: 15.99,
    compareAt: 19.99,
    rating: 4.7,
    sold: 2400,
    image: img("pillowcase"),
    swatch: "#cbb8e6",
    description:
      "Taie d'oreiller en soie : reduit la casse, garde l'hydratation et limite les frisottis.",
  },
  {
    id: "p10",
    slug: "kinky-curly-bundle",
    name: "Kinky Curly Bundle",
    brand: "TS Hair",
    category: "perruques",
    price: 39.99,
    compareAt: 54.99,
    rating: 4.8,
    sold: 1900,
    image: img("kinky-curly-bundle"),
    swatch: "#241a17",
    description:
      "Bundle cheveux Kinky Curly 100 % naturels, 3 meches incluses.",
  },
  {
    id: "p11",
    slug: "straight-bundle",
    name: "10A Straight Bundle",
    brand: "TS Hair",
    category: "perruques",
    price: 44.99,
    compareAt: 59.99,
    rating: 4.9,
    sold: 1500,
    image: img("10a-straight-bundle"),
    swatch: "#1b1b1f",
    description:
      "Extension lisse qualite 10A, doublee, adaptee aux poses longues.",
  },
];

export const categories = [
  { slug: "coiffure", label: "Coiffure & Styling" },
  { slug: "perruques", label: "Perruques & Extensions" },
  { slug: "soins", label: "Soins" },
  { slug: "accessoires", label: "Accessoires" },
  { slug: "appareils", label: "Appareils" },
];

export const getProduct = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getProductsByCategory = (category: string) =>
  products.filter((product) => product.category === category);

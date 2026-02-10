import type { Product } from "@/lib/types";

export type HomeCategory = {
  icon: string;
  label: string;
  href: string;
};

export const homeCategories: HomeCategory[] = [
  { icon: "style", label: "Card Holders", href: "/products?cat=card-holders" },
  { icon: "casino", label: "Dice Trays", href: "/products?cat=dice-trays" },
  { icon: "hexagon", label: "Token Organizers", href: "/products?cat=tokens" },
  { icon: "inventory_2", label: "Box Inserts", href: "/products" },
  { icon: "brush", label: "Paint Stations", href: "/products?cat=paint" },
];

/** Placeholder images (picsum.photos) – działają z next/image, bez blokad CORS/referrer. */
const PICSUM = (id: number, w = 800, h = 600) =>
  `https://picsum.photos/id/${id}/${w}/${h}`;

export const featuredProducts: Product[] = [
  {
    id: "1",
    slug: "dragons-hoard",
    name: "Gloomhaven Organizer",
    description:
      "Complete storage solution for cards, tokens, and map tiles. Fits perfectly in the original box.",
    price: 85,
    currency: "$",
    imageUrl: PICSUM(10),
    rating: 4.5,
  },
  {
    id: "2",
    slug: "dice-vault",
    name: "D&D Dice Vault",
    description:
      "Premium hardwood vault with magnetic closure. Keeps your polyhedral treasures safe from wandering rogues.",
    price: 45,
    currency: "$",
    imageUrl: PICSUM(20),
    rating: 5,
  },
  {
    id: "3",
    slug: "card-holders",
    name: "Universal Card Holders",
    description:
      "Modular card racks compatible with sleeved cards. Enhance visibility and save table space.",
    price: 30,
    currency: "$",
    imageUrl: PICSUM(30),
    rating: 5,
  },
];

export const heroImageUrl = PICSUM(15, 1200, 675);

export type FeatureItem = {
  icon: string;
  title: string;
  description: string;
};

export const homeFeatures: FeatureItem[] = [
  {
    icon: "precision_manufacturing",
    title: "Precision Fit",
    description:
      "Laser-cut to within a fraction of a millimeter. No lid lift, guaranteed perfection for your boxes.",
  },
  {
    icon: "diamond",
    title: "Premium Materials",
    description:
      "Sourced from sustainable Baltic Birch and high-grade acrylics for durability and aesthetics.",
  },
  {
    icon: "bolt",
    title: "Fast Setup",
    description:
      "Get your game to the table in minutes, not hours. More play, less prep time.",
  },
];

/**
 * Typy pod sklep (inserty/organizery).
 */

export type Product = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  price: number;
  currency?: string;
  imageUrl?: string;
  images?: string[];
  category?: string;
  rating?: number;
  reviewCount?: number;
};

export type ProductDetail = Product & {
  subtitle?: string;
  edition?: string;
  longDescription?: string;
  priceOriginal?: number;
  reviewCount: number;
  ratingBreakdown?: { stars: number; percent: number }[];
  shippingNote?: string;
  features?: string[];
  specs?: { icon: string; label: string; value: string }[];
  compatibleWith?: string[];
  downloads?: { icon: string; title: string; subtitle: string; href: string }[];
  reviews?: {
    author: string;
    badge?: string;
    initials: string;
    rating: number;
    text: string;
    date: string;
  }[];
};

export type Category = {
  id: string;
  slug: string;
  name: string;
};

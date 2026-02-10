/**
 * Typy pod sklep (inserty/organizery).
 * Mocki i dane – później.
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

export type Category = {
  id: string;
  slug: string;
  name: string;
};

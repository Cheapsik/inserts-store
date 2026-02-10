import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dragonsHoardProduct } from "@/lib/mocks/product";
import { ProductDetailView } from "./ProductDetailView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = slug === "dragons-hoard" ? dragonsHoardProduct : null;
  if (!product) return { title: "Product" };
  return {
    title: `Ancient Archive – ${product.name} ${product.subtitle ?? ""}`.trim(),
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  if (!slug) notFound();

  const product = slug === "dragons-hoard" ? dragonsHoardProduct : null;
  if (!product) notFound();

  return <ProductDetailView product={product} />;
}

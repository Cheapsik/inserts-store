"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { Icon } from "./Icon";
import { StarRating } from "./StarRating";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const imageUrl =
    product.imageUrl ?? (product.images && product.images[0]) ?? "";
  const rating = product.rating ?? 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-[#1a1712] transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(244,175,37,0.1)]",
        className
      )}
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/40 transition-colors duration-500 group-hover:bg-transparent" />
        <motion.button
          type="button"
          className="absolute bottom-4 right-4 flex rounded-full bg-primary p-3 text-background-dark shadow-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          initial={{ y: 16 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          aria-label="Add to cart"
        >
          <Icon name="add_shopping_cart" />
        </motion.button>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <Link href={`/products/${product.slug}`}>
          <h4 className="text-xl font-bold text-white transition-colors group-hover:text-primary">
            {product.name}
          </h4>
        </Link>
        {product.description && (
          <p className="line-clamp-2 text-sm text-white/50">{product.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
          <span className="text-lg font-bold text-primary">
            {product.currency ?? ""}{product.price.toFixed(2)}
          </span>
          <StarRating value={rating} size={14} className="text-primary" />
        </div>
      </div>
    </motion.article>
  );
}

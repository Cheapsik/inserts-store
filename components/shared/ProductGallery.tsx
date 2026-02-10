"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type ProductGalleryProps = {
  images: string[];
  edition?: string;
  mainAlt?: string;
};

export function ProductGallery({
  images,
  edition,
  mainAlt = "Product",
}: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const hasVideoPlaceholder = images.length <= 4;

  return (
    <div className="flex flex-col gap-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg border border-border-stone bg-surface-dark"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative h-full w-full"
          >
            <Image
              src={images[selected] ?? images[0]}
              alt={mainAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 1024px) 100vw, 65vw"
            />
          </motion.div>
        </AnimatePresence>
        {edition && (
          <div className="absolute left-4 top-4 rounded border border-white/10 bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
            {edition}
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-4 gap-4">
        {images.slice(0, 4).map((src, i) => (
          <motion.button
            key={i}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            onClick={() => setSelected(i)}
            className={cn(
              "aspect-square overflow-hidden rounded-lg transition-colors",
              selected === i
                ? "border-2 border-primary ring-2 ring-primary/20"
                : "border border-border-stone hover:border-text-muted"
            )}
          >
            <Image
              src={src}
              alt=""
              width={120}
              height={120}
              className={cn(
                "h-full w-full object-cover transition-opacity",
                selected === i ? "opacity-80" : "opacity-60 hover:opacity-100"
              )}
            />
          </motion.button>
        ))}
        {hasVideoPlaceholder && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-border-stone bg-surface-dark transition-colors hover:border-text-muted"
          >
            <Icon name="play_circle" className="text-text-muted transition-colors group-hover:text-white" />
            <div className="absolute inset-0 bg-black/20" />
          </motion.button>
        )}
      </div>
    </div>
  );
}

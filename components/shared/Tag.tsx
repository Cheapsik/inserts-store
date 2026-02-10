"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type TagProps = {
  children: React.ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      className={cn(
        "inline-flex cursor-help items-center rounded border border-border-stone bg-[#2a241b] px-3 py-1 text-xs text-white transition-colors hover:border-terracotta",
        className
      )}
    >
      {children}
    </motion.span>
  );
}

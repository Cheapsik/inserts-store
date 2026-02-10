"use client";

import { motion } from "framer-motion";
import { StarRating } from "./StarRating";
import { cn } from "@/lib/utils";

type ReviewCardProps = {
  author: string;
  badge?: string;
  initials: string;
  rating: number;
  text: string;
  date: string;
  className?: string;
};

export function ReviewCard({
  author,
  badge,
  initials,
  rating,
  text,
  date,
  className,
}: ReviewCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={cn(
        "rounded-lg border border-border-stone bg-background-dark p-6",
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border-stone bg-surface-dark font-bold text-terracotta">
            {initials}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{author}</p>
            {badge && <p className="text-xs text-text-muted">{badge}</p>}
          </div>
        </div>
        <span className="text-xs text-text-muted">{date}</span>
      </div>
      <div className="mb-3">
        <StarRating value={rating} size={14} />
      </div>
      <p className="text-sm leading-relaxed text-gray-300">{text}</p>
    </motion.article>
  );
}

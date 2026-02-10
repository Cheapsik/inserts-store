"use client";

import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  value: number; // 0–5, może być 4.5
  size?: number;
  className?: string;
};

export function StarRating({ value, size = 18, className }: StarRatingProps) {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return (
    <div className={cn("flex items-center gap-0.5 text-primary", className)}>
      {Array.from({ length: full }, (_, i) => (
        <Icon key={`f-${i}`} name="star" fill size={size} />
      ))}
      {half ? <Icon name="star_half" fill size={size} /> : null}
      {Array.from({ length: empty }, (_, i) => (
        <Icon key={`e-${i}`} name="star" size={size} />
      ))}
    </div>
  );
}

"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { StarRating } from "./StarRating";
import { cn } from "@/lib/utils";

type RatingSummaryProps = {
  value: number;
  count: number;
  countLabel?: string;
  breakdown: { stars: number; percent: number }[];
  className?: string;
};

export function RatingSummary({
  value,
  count,
  countLabel = "scrolls",
  breakdown,
  className,
}: RatingSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn(
        "rounded-lg border border-border-stone bg-surface-dark p-6",
        className
      )}
    >
      <div className="flex flex-wrap gap-x-8 gap-y-6">
        <div className="flex flex-col gap-2">
          <p className="text-5xl font-bold leading-tight tracking-tighter text-white">
            {value}
          </p>
          <StarRating value={value} size={20} />
          <p className="text-sm font-medium text-text-muted">
            Based on {count} {countLabel}
          </p>
        </div>
        <div className="grid min-w-[200px] flex-1 grid-cols-[20px_1fr_40px] items-center gap-y-2">
          {breakdown.map((row, i) => (
            <Fragment key={row.stars}>
              <p className="text-xs font-bold text-white">{row.stars}</p>
              <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-border-stone">
                <motion.div
                  className="rounded-full bg-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${row.percent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                />
              </div>
              <p className="text-right text-xs text-text-muted">{row.percent}%</p>
            </Fragment>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

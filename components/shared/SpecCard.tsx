"use client";

import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type SpecCardProps = {
  icon: string;
  label: string;
  value: string;
  className?: string;
};

export function SpecCard({ icon, label, value, className }: SpecCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className={cn(
        "rounded-md border border-border-stone bg-surface-dark p-4 transition-colors group hover:border-primary/50",
        className
      )}
    >
      <div className="mb-1 flex items-center gap-2 text-text-muted">
        <Icon name={icon} className="text-lg" />
        <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-white">{value}</p>
    </motion.div>
  );
}

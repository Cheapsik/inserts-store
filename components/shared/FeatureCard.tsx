"use client";

import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={cn(
        "rounded-lg border border-white/5 bg-white/5 p-6 text-center transition-colors hover:bg-white/10",
        className
      )}
    >
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-primary shadow-[0_0_15px_rgba(244,175,37,0.2)]">
        <Icon name={icon} className="text-3xl" />
      </div>
      <h4 className="mb-3 text-xl font-bold text-white">{title}</h4>
      <p className="font-body leading-relaxed text-white/60">{description}</p>
    </motion.div>
  );
}

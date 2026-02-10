"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type CategoryLinkProps = {
  icon: string;
  label: string;
  href: string;
  className?: string;
};

export function CategoryLink({ icon, label, href, className }: CategoryLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-5 py-3 transition-all hover:border-primary/50 hover:bg-white/10",
        className
      )}
    >
      <motion.span
        className="text-primary"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <Icon name={icon} />
      </motion.span>
      <span className="text-lg font-medium text-white">{label}</span>
    </Link>
  );
}

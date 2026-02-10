"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export type Crumb = { label: string; href?: string };

type BreadcrumbsProps = { items: Crumb[] };

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm">
      {items.map((item, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="flex items-center gap-2"
        >
          {i > 0 && <span className="text-text-muted">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="text-text-muted transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-primary">{item.label}</span>
          )}
        </motion.span>
      ))}
    </nav>
  );
}

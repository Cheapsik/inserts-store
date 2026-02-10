"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/shared/Icon";

const links = [
  { label: "Shipping Spells", href: "#" },
  { label: "Return Scroll", href: "#" },
  { label: "Guild Terms", href: "#" },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-auto border-t border-border-stone bg-[#110e0a] py-12 px-10"
    >
      <div className="layout-container mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <Icon name="token" className="text-3xl text-terracotta" />
          <span className="font-bold uppercase tracking-wider text-white">
            Ancient Archive
          </span>
        </div>
        <div className="flex gap-8 text-sm text-text-muted">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-xs text-text-muted/50">
          © {new Date().getFullYear()} Ancient Archive. Crafted with mana.
        </p>
      </div>
    </motion.footer>
  );
}

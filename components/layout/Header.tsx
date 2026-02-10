"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/shared/Icon";
import { Button } from "@/components/shared/Button";

const navItems = [
  { label: "Hoard", href: "/" },
  { label: "Relics", href: "/products" },
  { label: "Grimoires", href: "/products" },
];

export function Header() {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0.9 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-border-stone bg-background-dark/95 px-6 py-3 backdrop-blur-sm lg:px-10"
    >
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-4 text-white">
          <span className="flex size-8 items-center justify-center text-primary">
            <Icon name="token" className="text-3xl" />
          </span>
          <h2 className="text-lg font-bold uppercase leading-tight tracking-[-0.015em] text-white">
            Ancient Archive
          </h2>
        </Link>
        <nav className="hidden md:flex items-center gap-9">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium uppercase leading-normal tracking-wider text-text-muted transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-1 items-center justify-end gap-6">
        <label className="hidden sm:flex min-w-40 max-w-64 flex-col">
          <div className="flex h-10 w-full flex-1 items-stretch rounded-lg border border-border-stone bg-surface-dark transition-colors focus-within:border-primary">
            <span className="flex items-center justify-center bg-transparent pl-3 text-text-muted">
              <Icon name="search" size={20} />
            </span>
            <input
              type="search"
              placeholder="Search the archives..."
              className="min-w-0 flex-1 border-none bg-transparent px-3 text-sm font-normal text-white placeholder:text-text-muted focus:ring-0"
            />
          </div>
        </label>
        <div className="flex gap-3">
          <Button variant="icon" aria-label="Cart">
            <Icon name="shopping_cart" size={20} />
          </Button>
          <Button variant="icon" aria-label="Account">
            <Icon name="account_circle" size={20} />
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

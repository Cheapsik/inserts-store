"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type NewsletterSectionProps = {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  submitLabel?: string;
  className?: string;
};

export function NewsletterSection({
  title = "Join the Adventurer's Guild",
  subtitle = "Subscribe for exclusive loot drops, early access to new designs, and magical discounts directly to your inbox.",
  placeholder = "Enter your email scroll...",
  submitLabel = "Join",
  className,
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={cn(
        "relative mb-16 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-[#2a2414] to-background-dark py-16 text-center shadow-2xl",
        className
      )}
    >
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      <div className="relative z-10 px-4">
        <Icon name="mail" className="mb-4 text-4xl text-primary" />
        <h2 className="mb-4 text-3xl font-bold text-white">{title}</h2>
        <p className="mx-auto mb-8 max-w-lg font-body text-white/70">
          {subtitle}
        </p>
        <form
          className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="flex-grow rounded-lg border border-white/20 bg-background-dark px-4 py-3 font-body text-white transition-colors placeholder:text-white/30 focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-primary px-6 py-3 font-bold text-background-dark shadow-lg transition-colors hover:bg-primary/90"
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </motion.section>
  );
}

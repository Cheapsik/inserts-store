"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "icon";
  glow?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  glow = false,
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-bold transition-colors disabled:opacity-50";
  const variants = {
    primary: "bg-primary text-background-dark h-14 px-6 uppercase tracking-widest text-lg",
    secondary:
      "border border-border-stone bg-surface-dark text-white hover:bg-border-stone size-10 rounded-lg",
    icon: "rounded-lg size-10 bg-surface-dark border border-border-stone text-white hover:bg-border-stone",
  };

  const content = (
    <button
      className={cn(base, variants[variant], glow && "btn-glow", className)}
      {...props}
    >
      {children}
    </button>
  );

  if (variant === "primary" && glow) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        {content}
      </motion.div>
    );
  }
  return content;
}

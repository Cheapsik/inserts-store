"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

type DownloadLinkProps = {
  icon: string;
  title: string;
  subtitle: string;
  href: string;
  className?: string;
};

export function DownloadLink({
  icon,
  title,
  subtitle,
  href,
  className,
}: DownloadLinkProps) {
  return (
    <motion.div whileHover={{ x: 2 }} transition={{ type: "spring", stiffness: 400 }}>
      <Link
        href={href}
        className={cn(
          "mb-3 flex items-center justify-between rounded border border-border-stone bg-background-dark p-3 transition-colors hover:border-primary group last:mb-0",
          className
        )}
      >
        <div className="flex items-center gap-3">
          <Icon name={icon} className="text-terracotta" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-white transition-colors group-hover:text-primary">
              {title}
            </span>
            <span className="text-xs text-text-muted">{subtitle}</span>
          </div>
        </div>
        <Icon
          name="arrow_forward"
          className="text-text-muted transition-transform group-hover:translate-x-1"
        />
      </Link>
    </motion.div>
  );
}

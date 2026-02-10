"use client";

import { cn } from "@/lib/utils";

type IconProps = {
  name: string;
  className?: string;
  fill?: boolean;
  size?: number;
};

/** Material Symbols Outlined – wymaga fontu w layout (link Google Fonts). */
export function Icon({ name, className, fill = false, size }: IconProps) {
  return (
    <span
      className={cn("material-symbols-outlined", className)}
      style={{
        fontVariationSettings: fill ? "'FILL' 1" : "'FILL' 0",
        ...(size ? { fontSize: size } : {}),
      }}
    >
      {name}
    </span>
  );
}

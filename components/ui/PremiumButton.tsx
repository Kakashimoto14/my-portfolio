"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type PremiumButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  download?: boolean;
};

const variantClassNames = {
  primary:
    "bg-white text-black hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(255,255,255,0.16)]",
  secondary:
    "border border-white/12 bg-white/[0.04] text-white hover:-translate-y-0.5 hover:border-white/22 hover:bg-white/[0.08]",
  ghost:
    "border border-white/10 bg-transparent text-white/80 hover:-translate-y-0.5 hover:border-white/18 hover:text-white",
} as const;

export function PremiumButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
  disabled = false,
  download = false,
}: PremiumButtonProps) {
  const sharedClassName = `inline-flex min-h-12 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.01em] transition ${variantClassNames[variant]} ${className}`;

  if (disabled || !href) {
    return (
      <span
        aria-disabled="true"
        className={`${sharedClassName} cursor-not-allowed border border-white/10 bg-white/[0.02] text-white/35 shadow-none hover:translate-y-0`}
      >
        {children}
      </span>
    );
  }

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={download || undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={sharedClassName}
    >
      {children}
    </motion.a>
  );
}

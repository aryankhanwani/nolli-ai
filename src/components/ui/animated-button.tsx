"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type AnimatedButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "large";
  className?: string;
};

const VARIANT_CLASS = {
  primary: "button-primary",
  outline: "button-outline",
  ghost: "button-ghost",
} as const;

/**
 * Interactive button with a two-layer text roll-up on hover: the visible
 * label slides up and out while an identical copy rises from below into
 * place, then reverses when the pointer leaves. In-page anchors (href
 * starting with "#") render a plain <a>; everything else uses next/link.
 */
export function AnimatedButton({
  href,
  children,
  variant = "primary",
  size = "large",
  className,
}: AnimatedButtonProps) {
  const classes = cn(
    "button button-animated focus-ring",
    VARIANT_CLASS[variant],
    size === "large" && "button-large",
    className,
  );

  const label = (
    <span className="button-label">
      <span className="button-label-text">{children}</span>
      <span className="button-label-text" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}

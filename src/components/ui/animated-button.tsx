"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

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
 * Interactive button with a shiny glow that tracks the cursor: while
 * hovered, a soft highlight sits under the pointer and follows it across
 * the surface. In-page anchors (href starting with "#") render a plain
 * <a>; everything else uses next/link.
 */
export function AnimatedButton({
  href,
  children,
  variant = "primary",
  size = "large",
  className,
}: AnimatedButtonProps) {
  const classes = cn(
    "button button-shine focus-ring",
    VARIANT_CLASS[variant],
    size === "large" && "button-large",
    className,
  );

  // Track the pointer position as CSS variables so the glow follows it.
  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty(
      "--shine-x",
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    el.style.setProperty(
      "--shine-y",
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  };

  const label = (
    <>
      <span className="button-label">{children}</span>
      <span className="button-shine-glow" aria-hidden="true" />
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} onMouseMove={handleMove}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onMouseMove={handleMove}>
      {label}
    </Link>
  );
}

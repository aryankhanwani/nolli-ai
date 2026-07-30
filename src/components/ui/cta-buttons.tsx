"use client";

import { cn } from "@/lib/utils";

import { AnimatedButton } from "./animated-button";

type CtaButtonsProps = {
  /** Extra layout class for the wrapper (e.g. "hero-actions"). */
  className?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Hide the secondary button for single-CTA placements. */
  showSecondary?: boolean;
  size?: "default" | "large";
};

/**
 * The shared call-to-action pairing used across the site: a primary
 * "start free" action plus an optional secondary "watch" action, both
 * rendered as animated roll-up buttons.
 */
export function CtaButtons({
  className,
  primaryLabel = "Start free trial",
  primaryHref = "/start-free",
  secondaryLabel = "Watch the film",
  secondaryHref = "#product-film",
  showSecondary = true,
  size = "large",
}: CtaButtonsProps) {
  return (
    <div className={cn("cta-actions", className)}>
      <AnimatedButton href={primaryHref} variant="primary" size={size}>
        {primaryLabel}
      </AnimatedButton>
      {showSecondary && (
        <AnimatedButton href={secondaryHref} variant="outline" size={size}>
          {secondaryLabel}
        </AnimatedButton>
      )}
    </div>
  );
}

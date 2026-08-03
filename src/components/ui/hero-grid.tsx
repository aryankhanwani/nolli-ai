"use client";

import { useEffect, useRef } from "react";

/**
 * The hero backdrop grid, made interactive: a bright copy of the grid is
 * revealed only through a soft radial spotlight that follows the cursor, so
 * the lines appear to illuminate as the pointer moves across the hero.
 *
 * Pointer tracking is throttled to one update per animation frame and writes
 * straight to CSS custom properties, so it never triggers React re-renders.
 * Falls back to a static, centered glow when the pointer is idle or the user
 * prefers reduced motion.
 */
export function HeroGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let frame = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      root.style.setProperty("--grid-x", `${px}px`);
      root.style.setProperty("--grid-y", `${py}px`);
    };

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;
      root.style.setProperty("--grid-active", "1");
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      root.style.setProperty("--grid-active", "0");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="hero-ambient" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-grid hero-grid-glow" />
    </div>
  );
}

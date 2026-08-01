"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { Reveal, RevealItem } from "@/components/ui/reveal";

type Stat = {
  target: number;
  label: string;
  format: (value: number) => string;
};

const STATS: Stat[] = [
  {
    target: 3500,
    label: "Architects",
    format: (n) => `${Math.round(n).toLocaleString("en-US")}+`,
  },
  {
    target: 1_000_000,
    label: "Renders generated",
    format: (n) =>
      `${new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(n)}+`,
  },
  {
    target: 4.9,
    label: "Star rating",
    format: (n) => n.toFixed(1),
  },
];

function CountUpStat({ target, format }: Stat) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;

    if (shouldReduceMotion) {
      node.textContent = format(target);
      return;
    }

    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        node.textContent = format(value);
      },
    });

    return () => controls.stop();
  }, [inView, target, format, shouldReduceMotion]);

  return (
    <span ref={ref} aria-label={format(target)}>
      {format(0)}
    </span>
  );
}

export function StatsBand() {
  return (
    <section className="stats-band" aria-label="Nolli by the numbers">
      <Reveal className="container-shell" amount={0.6}>
        <dl className="stats-row">
          {STATS.map((stat) => (
            <RevealItem as="div" className="stat-item" key={stat.label}>
              <dt className="stat-value">
                <CountUpStat {...stat} />
              </dt>
              <dd className="stat-label">{stat.label}</dd>
            </RevealItem>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

import { Reveal, RevealItem } from "@/components/ui/reveal";

function DragHandleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 7l-4 5 4 5M16 7l4 5-4 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.4l2.7 2.7L12.6 4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const REVEAL_POINTS = [
  "Keeps your exact lines, proportions, and layout intact",
  "Photoreal materials, lighting, and shadows in one pass",
  "Ready to present in seconds — no re-drawing required",
];

export function BeforeAfterSection() {
  const [value, setValue] = useState(50);

  return (
    <section
      id="before-after"
      className="content-section reveal-section"
      aria-labelledby="reveal-heading"
    >
      <div className="container-shell reveal-grid">
        <Reveal className="section-header reveal-copy">
          <RevealItem as="p" className="section-kicker">
            See the difference
          </RevealItem>
          <RevealItem as="h2" id="reveal-heading">
            From rough sketch to finished render.
          </RevealItem>
          <RevealItem as="p" className="section-subtext">
            Drag the slider — same house, seconds apart.
          </RevealItem>

          <RevealItem as="ul" className="reveal-points">
            {REVEAL_POINTS.map((point) => (
              <li key={point}>
                <span className="reveal-point-check">
                  <CheckIcon />
                </span>
                {point}
              </li>
            ))}
          </RevealItem>

          <RevealItem className="reveal-hint">
            <span className="reveal-hint-grip">
              <DragHandleIcon />
            </span>
            Drag to reveal the render
          </RevealItem>
        </Reveal>

        <motion.div
          className="reveal-frame"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="reveal-media">
            <Image
              src="/step-3.png"
              alt="Finished architectural render"
              fill
              sizes="(min-width: 64rem) 26rem, 90vw"
              className="reveal-img"
            />
          </div>

          <div
            className="reveal-media reveal-media-before"
            style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
          >
            <Image
              src="/step-1.png"
              alt="Original hand sketch"
              fill
              sizes="(min-width: 64rem) 26rem, 90vw"
              className="reveal-img"
            />
          </div>

          <div
            className="reveal-divider"
            style={{ left: `${value}%` }}
            aria-hidden="true"
          >
            <span className="reveal-grip">
              <DragHandleIcon />
            </span>
          </div>

          <span
            className="reveal-tag reveal-tag-before"
            style={{ opacity: value > 14 ? 1 : 0 }}
          >
            Sketch
          </span>
          <span
            className="reveal-tag reveal-tag-after"
            style={{ opacity: value < 86 ? 1 : 0 }}
          >
            Render
          </span>

          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            className="reveal-range"
            aria-label="Drag to compare the sketch and the finished render"
          />
        </motion.div>
      </div>
    </section>
  );
}

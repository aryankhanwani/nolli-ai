"use client";

import { motion } from "motion/react";
import type { CSSProperties, MouseEvent } from "react";

import { Reveal, RevealItem } from "@/components/ui/reveal";

type CompareRow = {
  label: string;
  nolli: string;
  outsourcing: string;
};

const COMPARE_ROWS: CompareRow[] = [
  {
    label: "Speed",
    nolli: "3–5 second renders",
    outsourcing: "2–5 days per render",
  },
  {
    label: "Savings",
    nolli: "$0.05 per HD render",
    outsourcing: "$99–$200 per render",
  },
  {
    label: "Revisions",
    nolli: "Unlimited, instant",
    outsourcing: "Limited, extra fees",
  },
  {
    label: "Delivery",
    nolli: "Instant downloads",
    outsourcing: "Emails and messages",
  },
  {
    label: "Volume",
    nolli: "Up to 800 renders/mo",
    outsourcing: "High volume impractical",
  },
  {
    label: "Control",
    nolli: "Full creative control",
    outsourcing: "Dependent on vendor",
  },
  {
    label: "Value & ROI",
    nolli: "ROI in just 1 render",
    outsourcing: "Pay upfront, no refunds",
  },
];

// Header sits on row line 1; each data row claims the next line down.
const HEADER_ROW = 1;

function CheckMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.6 8.3 6.6 11.2 12.4 5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrossMark() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5 5l6 6M11 5l-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ComparisonSection() {
  // Same cursor-follow glow used on the how-it-works cards.
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const cell = (col: number, row: number): CSSProperties => ({
    gridColumn: col,
    gridRow: row,
  });

  // Marks pop in one row at a time as the table scrolls into view.
  const markMotion = (index: number) => ({
    initial: { scale: 0, opacity: 0 },
    whileInView: { scale: 1, opacity: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: {
      delay: 0.2 + index * 0.06,
      type: "spring" as const,
      stiffness: 420,
      damping: 20,
    },
  });

  return (
    <section
      id="compare"
      className="content-section compare-section"
      aria-labelledby="compare-heading"
    >
      <div className="container-shell">
        <Reveal className="section-header section-header-center">
          <RevealItem as="p" className="section-kicker">
            Compare
          </RevealItem>
          <RevealItem as="h2" id="compare-heading">
            Nolli vs. outsourcing.
          </RevealItem>
          <RevealItem as="p" className="section-subtext">
            The same renders, without the wait or the invoice.
          </RevealItem>
        </Reveal>

        {/* On phones the three text columns can't fit; the panel keeps a
            comfortable min-width and the wrapper scrolls horizontally instead
            of clipping. On tablet/desktop it fits and never scrolls. */}
        <div className="compare-scroll">
        <motion.div
          className="compare-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="compare-highlight"
            style={{
              gridColumn: 2,
              gridRow: `${HEADER_ROW} / ${HEADER_ROW + 1 + COMPARE_ROWS.length}`,
            }}
            aria-hidden="true"
          />

          <div
            className="compare-cell compare-cell-head compare-cell-label"
            style={cell(1, HEADER_ROW)}
            onMouseMove={handleMove}
          />
          <div
            className="compare-cell compare-cell-head compare-cell-nolli"
            style={cell(2, HEADER_ROW)}
            onMouseMove={handleMove}
          >
            <span className="compare-col-heading">Nolli AI Architect</span>
          </div>
          <div
            className="compare-cell compare-cell-head compare-cell-outsourcing"
            style={cell(3, HEADER_ROW)}
            onMouseMove={handleMove}
          >
            <span className="compare-col-heading compare-col-heading-muted">
              Outsourcing
            </span>
          </div>

          {COMPARE_ROWS.map((row, index) => {
            const line = HEADER_ROW + 1 + index;
            return (
              <div key={row.label} style={{ display: "contents" }}>
                <div
                  className="compare-cell compare-cell-label"
                  style={cell(1, line)}
                  onMouseMove={handleMove}
                >
                  {row.label}
                </div>
                <div
                  className="compare-cell compare-cell-nolli"
                  style={cell(2, line)}
                  onMouseMove={handleMove}
                >
                  <motion.span
                    className="compare-mark compare-mark-yes"
                    aria-hidden="true"
                    {...markMotion(index)}
                  >
                    <CheckMark />
                  </motion.span>
                  <span className="compare-value-text">{row.nolli}</span>
                </div>
                <div
                  className="compare-cell compare-cell-outsourcing"
                  style={cell(3, line)}
                  onMouseMove={handleMove}
                >
                  <motion.span
                    className="compare-mark compare-mark-no"
                    aria-hidden="true"
                    {...markMotion(index)}
                  >
                    <CrossMark />
                  </motion.span>
                  <span className="compare-value-text">{row.outsourcing}</span>
                </div>
              </div>
            );
          })}
        </motion.div>
        </div>
      </div>
    </section>
  );
}

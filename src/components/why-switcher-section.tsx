"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const switcherItems = [
  {
    title: "30 Seconds. Not 7 Days",
    description: "Turn sketches into photorealistic visuals in seconds.",
    video: "/nolli-architecture.mp4",
    label: "Sketch to render",
  },
  {
    title: "Unmatched Realism",
    description: "Renders so realistic, clients approve on the first show.",
    video: "/anystyle.mp4",
    label: "Photoreal detail",
  },
  {
    title: "Perfect for Interiors",
    description: "Create precise, detailed interior visualizations in any style.",
    video: "/nolli-architecture.mp4",
    label: "Interior previews",
  },
  {
    title: "Your Vision. Not a Template",
    description: "Design anything, just the way you want.",
    video: "/anystyle.mp4",
    label: "Custom direction",
  },
];

const smoothTransition = {
  duration: 0.36,
  ease: [0.22, 1, 0.36, 1],
} as const;

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="switcher-chevron"
      fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={smoothTransition}
    >
      <path
        d="m5 8 5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function MultilineTitle({ title }: { title: string }) {
  return (
    <>
      {title.split("\n").map((line) => (
        <span key={line}>{line}</span>
      ))}
    </>
  );
}

export function WhySwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeItem = switcherItems[activeIndex];

  return (
    <div className="switcher-panel">
      <div className="switcher-video-frame">
        <AnimatePresence mode="wait">
          <motion.video
            key={`${activeIndex}-${activeItem.video}`}
            className="switcher-video"
            autoPlay={!shouldReduceMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${activeItem.label} preview`}
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={smoothTransition}
          >
            <source src={activeItem.video} type="video/mp4" />
            Your browser does not support the video element.
          </motion.video>
        </AnimatePresence>
      </div>

      <div className="switcher-accordion">
        {switcherItems.map((item, index) => {
          const isActive = index === activeIndex;
          const panelId = `why-switcher-panel-${index}`;

          return (
            <motion.div
              layout
              className={`switcher-item ${
                isActive ? "switcher-item-active" : ""
              }`}
              key={item.title}
              transition={smoothTransition}
            >
              <motion.button
                layout
                type="button"
                className="switcher-trigger"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                transition={smoothTransition}
              >
                <span className="switcher-title">
                  <MultilineTitle title={item.title} />
                </span>
                <ChevronIcon open={isActive} />
              </motion.button>

              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    id={panelId}
                    className="switcher-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={smoothTransition}
                  >
                    <p>{item.description}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

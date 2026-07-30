"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const PROMPT_TEXT =
  "Dark slate gray roof, white stucco walls, black-framed glass windows, concrete pathway, LED lighting, and minimalist gravel landscaping with succulents.";

const STYLE_OPTIONS = [
  "Realistic Photo",
  "Semi Realistic",
  "Conceptual",
  "Cartoon Render",
];

function UploadCloudIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 18a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.03A3.75 3.75 0 0 1 17 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12v6m0-6-2.2 2.2M12 12l2.2 2.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Step 1 — a sketch thumbnail drops into an upload dropzone, on a loop. */
function UploadVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="hiw-visual hiw-upload">
      <div className="hiw-dropzone">
        <span className="hiw-dropzone-icon">
          <UploadCloudIcon />
        </span>
        <p className="hiw-dropzone-title">Drop your sketch</p>
        <p className="hiw-dropzone-sub">PNG · JPG · SketchUp export</p>
        <span className="hiw-upload-btn">Upload</span>
      </div>

      {!shouldReduceMotion && (
        <motion.div
          className="hiw-upload-file"
          initial={false}
          animate={{
            top: ["12%", "12%", "50%", "50%", "12%"],
            scale: [0.92, 0.92, 0.34, 0.34, 0.92],
            opacity: [0, 1, 1, 0, 0],
            rotate: [-7, -7, 0, 0, -7],
          }}
          transition={{
            duration: 3.6,
            times: [0, 0.2, 0.62, 0.74, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/step-1.png" alt="" draggable={false} />
        </motion.div>
      )}
    </div>
  );
}

/* Step 2 — custom style picker: sliding active pill + typed prompt. No images. */
function StyleVisual() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  const [active, setActive] = useState(0);
  // Counter runs past the text length to hold a short pause at "full",
  // then wraps back to 0 to retype. Kept as a counter so no state is set
  // synchronously inside an effect body.
  const [tick, setTick] = useState(0);
  const HOLD = 30;

  // Cycle the active style pill.
  useEffect(() => {
    if (!inView || shouldReduceMotion) return;
    const id = setInterval(
      () => setActive((a) => (a + 1) % STYLE_OPTIONS.length),
      1900,
    );
    return () => clearInterval(id);
  }, [inView, shouldReduceMotion]);

  // Typewriter for the prompt box.
  useEffect(() => {
    if (shouldReduceMotion || !inView) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % (PROMPT_TEXT.length + HOLD));
    }, 34);
    return () => clearInterval(id);
  }, [inView, shouldReduceMotion]);

  const typed = shouldReduceMotion
    ? PROMPT_TEXT
    : PROMPT_TEXT.slice(0, Math.min(tick, PROMPT_TEXT.length));

  return (
    <div className="hiw-visual hiw-style" ref={ref}>
      <div className="hiw-style-pills">
        {STYLE_OPTIONS.map((label, i) => (
          <span
            key={label}
            className={`hiw-pill${i === active ? " is-active" : ""}`}
          >
            {i === active && (
              <motion.span
                layoutId="hiw-pill-highlight"
                className="hiw-pill-highlight"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="hiw-pill-label">{label}</span>
          </span>
        ))}
      </div>

      <p className="hiw-prompt-label">Prompt</p>
      <div className="hiw-prompt-box">
        <span className="hiw-prompt-text">
          {typed}
          <span className="hiw-caret" />
        </span>
      </div>
    </div>
  );
}

/* Step 3 — the finished render reveals with a scan wipe + blur-to-sharp. */
function ResultVisual() {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });

  return (
    <div className="hiw-visual hiw-result" ref={ref}>
      <motion.div
        className="hiw-result-clip"
        initial={{ clipPath: "inset(100% 0% 0% 0%)", filter: "blur(14px)" }}
        animate={
          shouldReduceMotion
            ? { clipPath: "inset(0% 0% 0% 0%)", filter: "blur(0px)" }
            : inView
              ? {
                  clipPath: [
                    "inset(100% 0% 0% 0%)",
                    "inset(0% 0% 0% 0%)",
                    "inset(0% 0% 0% 0%)",
                    "inset(100% 0% 0% 0%)",
                  ],
                  filter: [
                    "blur(14px)",
                    "blur(0px)",
                    "blur(0px)",
                    "blur(14px)",
                  ],
                }
              : { clipPath: "inset(100% 0% 0% 0%)", filter: "blur(14px)" }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.6 }
            : {
                duration: 4.6,
                times: [0, 0.42, 0.86, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/step-3.png" alt="Finished architectural render" />
        <span className="hiw-result-shine" />
      </motion.div>

      {!shouldReduceMotion && (
        <motion.span
          className="hiw-result-scan"
          initial={{ top: "100%", opacity: 0 }}
          animate={
            inView
              ? { top: ["100%", "0%", "0%", "0%"], opacity: [0, 1, 0, 0] }
              : { top: "100%", opacity: 0 }
          }
          transition={{
            duration: 4.6,
            times: [0, 0.42, 0.5, 1],
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      <div className="hiw-result-badge">
        <span className="hiw-result-dot" />
        Render ready
      </div>
    </div>
  );
}

const STEPS = [
  {
    number: "01",
    title: "Upload your sketch",
    description:
      "Start with a sketch, 3D model view, site photo, or SketchUp screenshot. Nolli keeps the source idea visible while preparing it for a polished render.",
    Visual: UploadVisual,
  },
  {
    number: "02",
    title: "Pick your style",
    description:
      "Choose a built-in gallery style or add a prompt for mood, material, lighting, and camera direction so the output matches the client brief.",
    Visual: StyleVisual,
  },
  {
    number: "03",
    title: "Impress your client",
    description:
      "Generate presentation-ready renders in seconds, compare the strongest options, and share client-friendly visuals without slowing the design process.",
    Visual: ResultVisual,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="content-section how-section"
      aria-labelledby="how-heading"
    >
      <div className="container-shell">
        <div className="section-header">
          <p className="section-kicker">How it works</p>
          <h2 id="how-heading">From source material to finished visuals.</h2>
        </div>

        <div className="how-grid">
          {STEPS.map(({ number, title, description, Visual }, index) => (
            <motion.article
              className="how-card"
              key={number}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="how-card-media">
                <AnimatePresence>
                  <Visual />
                </AnimatePresence>
              </div>
              <div className="how-card-body">
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

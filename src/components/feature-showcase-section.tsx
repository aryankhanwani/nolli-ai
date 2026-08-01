"use client";

import { useState } from "react";

import { Reveal, RevealItem } from "@/components/ui/reveal";

type Feature = {
  title: string;
  description: string;
  video: string;
};

/**
 * The four core promises, each mapped to one of the available product clips.
 */
const FEATURES: Feature[] = [
  {
    title: "30 Seconds. Not 7 Days",
    description:
      "From sketch to client-ready render in about thirty seconds — the work that used to take a week, done before the meeting starts.",
    video: "/nolli-architecture.mp4",
  },
  {
    title: "Unmatched Realism",
    description: "Renders so realistic, clients approve on the first show.",
    video: "/hero-video-compressed.mp4",
  },
  {
    title: "Perfect for Interiors",
    description:
      "Create precise, detailed interior visualizations in any style.",
    video: "/anystyle.mp4",
  },
  {
    title: "Your Vision. Not a Template",
    description: "Design anything, just the way you want.",
    video: "/nolli-architecture.mp4",
  },
  {
    title: "Dozens of Built-in Styles",
    description:
      "Switch between photorealistic, conceptual, and cartoon looks without rebuilding your prompt.",
    video: "/anystyle.mp4",
  },
];

export function FeatureShowcaseSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="features"
      className="content-section showcase-section"
      aria-labelledby="showcase-heading"
    >
      <div className="container-shell">
        <Reveal className="section-header">
          <RevealItem as="p" className="section-kicker">
            Everything Nolli does
          </RevealItem>
          <RevealItem as="h2" id="showcase-heading">
            One tool for the whole render workflow.
          </RevealItem>
        </Reveal>

        <div className="showcase-grid">
          <ul className="showcase-list">
            {FEATURES.map((feature, index) => (
              <li key={feature.title}>
                <button
                  type="button"
                  className={`showcase-row focus-ring${
                    index === active ? " is-active" : ""
                  }`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-pressed={index === active}
                >
                  <span className="showcase-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="showcase-title">{feature.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="showcase-viewport" aria-live="polite">
            <div
              className="showcase-track"
              style={{ transform: `translateY(-${active * 100}%)` }}
            >
              {FEATURES.map((feature) => (
                <div className="showcase-slide" key={feature.title}>
                  <video
                    className="showcase-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={feature.title}
                  >
                    <source src={feature.video} type="video/mp4" />
                  </video>
                  <p className="showcase-caption">
                    <span className="sr-only">Showing: </span>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

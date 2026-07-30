"use client";

import { useState } from "react";

type Feature = {
  title: string;
  description: string;
  video: string;
};

/**
 * The nine product capabilities, compacted into five themed categories.
 * Each maps to one of the available product clips.
 */
const FEATURES: Feature[] = [
  {
    title: "Sketch-to-render speed",
    description:
      "From sketch to render before your coffee gets cold — then ten variations in the time it used to take to start one, always on the newest model the day it ships.",
    video: "/nolli-architecture.mp4",
  },
  {
    title: "Any input, any space",
    description:
      "A napkin sketch, a Revit screenshot, a floor-plan PDF, or a photo snapped on-site — Nolli transforms whatever you already have. No re-drawing, no re-modelling.",
    video: "/hero-video-compressed.mp4",
  },
  {
    title: "Interiors & environments",
    description:
      "Detailed interiors in any style, from warm Japandi to dark luxury — plus flat 2D site plans brought to life as fully detailed 3D worlds.",
    video: "/anystyle.mp4",
  },
  {
    title: "Precise, on-brand control",
    description:
      "Change one material without regenerating the scene, and ship every render under your studio's logo, mark, and palette — polished, in-house work every time.",
    video: "/nolli-architecture.mp4",
  },
  {
    title: "Cinematic motion",
    description:
      "Turn your best render into a cinematic walkthrough — the presentation moment that makes the room go quiet.",
    video: "/hero-video-compressed.mp4",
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
        <div className="section-header">
          <p className="section-kicker">Everything Nolli does</p>
          <h2 id="showcase-heading">One tool for the whole render workflow.</h2>
        </div>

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

"use client";

import { useState } from "react";

import { HlsVideo } from "@/components/ui/hls-video";
import { Reveal, RevealItem } from "@/components/ui/reveal";

type Feature = {
  title: string;
  description: string;
  /** HLS playlist for adaptive streaming. */
  hls: string;
  /** Progressive mp4 fallback for browsers without HLS support. */
  fallback: string;
};

/**
 * The four core promises, each mapped to one of the available product clips.
 */
const FEATURES: Feature[] = [
  {
    title: "30 Seconds. Not 7 Days",
    description:
      "From sketch to client-ready render in about thirty seconds — the work that used to take a week, done before the meeting starts.",
    hls: "/hls/vid-1/master.m3u8",
    fallback: "/vid-1.mp4",
  },
  {
    title: "Unmatched Realism",
    description: "Renders so realistic, clients approve on the first show.",
    hls: "/hls/vid-2/master.m3u8",
    fallback: "/vid-2.mp4",
  },
  {
    title: "Perfect for Interiors",
    description:
      "Create precise, detailed interior visualizations in any style.",
    hls: "/hls/vid-3/master.m3u8",
    fallback: "/vid-3.mp4",
  },
  {
    title: "Your Vision. Not a Template",
    description: "Design anything, just the way you want.",
    hls: "/hls/vid-4/master.m3u8",
    fallback: "/vid-4.mp4",
  },
  {
    title: "Dozens of Built-in Styles",
    description:
      "Switch between photorealistic, conceptual, and cartoon looks without rebuilding your prompt.",
    hls: "/hls/anystyle/master.m3u8",
    fallback: "/anystyle.mp4",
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
                  <HlsVideo
                    className="showcase-video"
                    src={feature.hls}
                    fallbackSrc={feature.fallback}
                    aria-label={feature.title}
                  />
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

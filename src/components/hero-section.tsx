"use client";

import Link from "next/link";
import {
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";

import { TextRotate } from "@/components/ui/text-rotate";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="button-arrow"
      fill="none"
    >
      <path
        d="M3.5 8h9m-3-3 3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <span className="play-icon" aria-hidden="true">
      <span />
    </span>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-ambient" aria-hidden="true">
          <div className="hero-light-core" />
          <div className="hero-light-haze" />
          <div className="hero-grid" />
        </div>

        <div className="container-shell hero-container">
          <div className="hero-content">
            <h1 id="hero-heading" className="hero-title">
              <span className="hero-title-line">Architecture, rendered</span>
              <LayoutGroup>
                <motion.span className="hero-rotation-line" layout>
                  <motion.span layout>exactly as</motion.span>
                  <span className="hero-rotating-surface">
                    <TextRotate
                      texts={["imagined.", "designed.", "intended."]}
                      mainClassName="hero-rotating-word"
                      staggerFrom="last"
                      initial={{ y: "105%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-110%", opacity: 0 }}
                      staggerDuration={0.018}
                      splitLevelClassName="hero-word-clip"
                      transition={{
                        type: "spring",
                        damping: 30,
                        stiffness: 380,
                      }}
                      rotationInterval={2800}
                      auto={!shouldReduceMotion}
                    />
                  </span>
                </motion.span>
              </LayoutGroup>
            </h1>

            <p className="hero-description">
              Turn sketches, plans, model screenshots, and site photos into
              presentation-ready architectural visuals without leaving your
              design intent behind.
            </p>

            <div className="hero-actions">
              <Link
                href="/start-free"
                className="button button-primary button-large focus-ring"
              >
                Start free trial
                <ArrowIcon />
              </Link>
              <a
                href="#product-film"
                className="button button-outline button-large focus-ring"
              >
                <PlayIcon />
                Watch the film
              </a>
            </div>
          </div>

          <div id="product-film" className="hero-video-frame">
            <div className="video-stage">
              <video
                className="hero-video"
                autoPlay={!shouldReduceMotion}
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label="Modern architectural interior footage"
              >
                <source src="/nolli-architecture.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

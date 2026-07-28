"use client";

/* eslint-disable @next/next/no-img-element */

import React from "react";
import { motion } from "motion/react";

export interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

export function TestimonialsColumn({
  className,
  testimonials,
  duration = 16,
}: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={`testimonials-column ${className ?? ""}`}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="testimonials-column-track"
      >
        {Array.from({ length: 2 }).map((_, groupIndex) => (
          <React.Fragment key={groupIndex}>
            {testimonials.map(({ text, image, name, role }) => (
              <figure className="testimonial-card" key={`${name}-${groupIndex}`}>
                <blockquote>{text}</blockquote>
                <figcaption>
                  <img src={image} alt={name} width={44} height={44} />
                  <span>
                    <strong>{name}</strong>
                    <span>{role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

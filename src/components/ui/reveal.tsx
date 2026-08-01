"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealTags = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  ul: motion.ul,
};

/**
 * Wrap a group of text elements (kicker, heading, subtext …) to fade + slide
 * them in together on scroll, each `RevealItem` child staggered slightly
 * behind the last.
 */
export function Reveal({
  children,
  className,
  amount = 0.5,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={container}
      transition={{ delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  as = "div",
  children,
  className,
  id,
}: {
  as?: keyof typeof revealTags;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const Component = revealTags[as] as typeof motion.div;
  return (
    <Component className={className} id={id} variants={item}>
      {children}
    </Component>
  );
}

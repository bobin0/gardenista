"use client";

import { motion } from "framer-motion";
import { wordReveal } from "./variants";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  once?: boolean;
}

/**
 * Word-by-word masked reveal. Each word sits in an overflow-hidden mask and
 * slides up into view, staggered. Content is real text — visible to crawlers
 * and screen readers — only its transform is animated.
 */
export function RevealText({
  text,
  className = "",
  delay = 0,
  as = "h2",
  once = true,
}: RevealTextProps) {
  const words = text.split(" ");
  const Comp = motion[as];

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10% 0px" }}
    >
      {words.map((word, i) => (
        <span key={i} className="reveal-word">
          <motion.span
            className="inline-block"
            variants={wordReveal}
            custom={i + delay}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

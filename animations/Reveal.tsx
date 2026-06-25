"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp } from "./variants";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Generic in-view fade-up wrapper. Content renders by default; only the
 * transform/opacity is animated so nothing ships blank on a headless render.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT } from "@/animations/variants";

/**
 * Branded loading screen. Counts to 100, then lifts away to reveal the page.
 * Locks scroll while visible so the hero entrance lands cleanly.
 */
export function Loader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 350 : 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 200);
    };
    requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => {
        document.body.style.overflow = "";
      }, 700);
      return () => clearTimeout(t);
    }
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center bg-forest"
          style={{ zIndex: 400 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col items-center"
          >
            <span className="font-display text-mint text-2xl tracking-tight">
              Gardenista <span className="text-mint-200/70">BB</span>
            </span>
            <div className="mt-6 h-px w-40 overflow-hidden bg-mint/20">
              <motion.div
                className="h-full bg-mint"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: count / 100 }}
                style={{ originX: 0 }}
                transition={{ ease: "linear" }}
              />
            </div>
            <span className="mt-4 font-sans text-mint/70 text-sm tabular-nums tracking-widest">
              {count.toString().padStart(3, "0")}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

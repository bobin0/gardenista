"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import { useCounter } from "@/hooks/useCounter";
import { EASE_OUT } from "@/animations/variants";

function StatItem({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const { value: current, ref } = useCounter(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: index * 0.1 }}
      className="relative flex flex-col items-center text-center"
    >
      <span className="font-display text-[clamp(3rem,7vw,5.5rem)] font-light leading-none tracking-tight text-forest">
        <span ref={ref} className="tabular-nums">
          {current}
        </span>
        <span className="text-emerald-400">{suffix}</span>
      </span>
      <span className="mt-3 max-w-[12ch] text-sm font-medium uppercase tracking-wider text-ink-muted">
        {label}
      </span>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="relative bg-canvas py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-10 rounded-[32px] border border-forest/10 bg-white/60 p-10 md:grid-cols-4 md:gap-6 md:p-16">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

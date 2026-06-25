"use client";

import { RevealText } from "@/animations/RevealText";
import { Reveal } from "@/animations/Reveal";

interface Props {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  dark = false,
}: Props) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      <Reveal>
        <span
          className={`flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.25em] ${
            dark ? "text-mint" : "text-emerald"
          }`}
        >
          <span className={`h-px w-8 ${dark ? "bg-mint" : "bg-emerald"}`} />
          {label}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        text={title}
        delay={1}
        className={`mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-light leading-[1.08] tracking-tight text-balance ${
          dark ? "text-canvas" : "text-ink"
        }`}
      />
      {description && (
        <Reveal delay={0.15}>
          <p
            className={`mt-5 text-pretty text-base leading-relaxed md:text-lg ${
              dark ? "text-canvas/75" : "text-ink-muted"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

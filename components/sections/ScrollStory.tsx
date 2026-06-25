"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { storySteps } from "@/lib/data";

/**
 * Pinned scroll-telling: the section sticks while four phases of a garden
 * transformation crossfade in place — empty plot → design → build → finished.
 * Built on GSAP ScrollTrigger with a single pinned timeline.
 */
export function ScrollStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
      const texts = gsap.utils.toArray<HTMLElement>(".story-text");
      const total = panels.length;

      // Initial state: first panel visible, rest masked below.
      panels.forEach((p, i) => {
        gsap.set(p, { clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" });
        gsap.set(p.querySelector("img"), { scale: i === 0 ? 1 : 1.3 });
      });
      texts.forEach((t, i) => gsap.set(t, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 30 }));
      gsap.set(".story-progress-fill", { scaleY: 1 / total });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${total * 100}%`,
          scrub: 1,
          pin: ".story-stage",
          anticipatePin: 1,
        },
      });

      for (let i = 1; i < total; i++) {
        const at = i;
        tl.to(panels[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, at)
          .to(panels[i].querySelector("img"), { scale: 1, duration: 1.2, ease: "power2.out" }, at)
          .to(texts[i - 1], { autoAlpha: 0, y: -30, duration: 0.4 }, at)
          .fromTo(texts[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.3)
          .to(".story-progress-fill", { scaleY: (i + 1) / total, duration: 1, ease: "none" }, at);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="proces" ref={root} className="relative bg-forest">
      <div className="story-stage relative h-[100svh] overflow-hidden">
        {/* Stacked image panels */}
        {storySteps.map((s) => (
          <div key={s.step} className="story-panel absolute inset-0">
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-forest/20" />
          </div>
        ))}

        {/* Vertical progress rail */}
        <div className="absolute right-6 top-1/2 hidden h-48 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-canvas/15 md:block">
          <div className="story-progress-fill h-full w-full origin-top rounded-full bg-mint" />
        </div>

        {/* Step copy */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 pb-20 md:px-8 md:pb-28">
          <div className="relative w-full max-w-2xl">
            <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.3em] text-mint">
              Ako pracujeme
            </span>
            <div className="relative h-[clamp(11rem,26vh,15rem)]">
              {storySteps.map((s) => (
                <div key={s.step} className="story-text absolute inset-0">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl text-mint/50 md:text-6xl">{s.step}</span>
                    <h3 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight text-canvas">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-4 max-w-md text-pretty text-base text-canvas/80 md:text-lg">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-motion / no-JS fallback: a clean static sequence */}
      <noscript>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-2">
          {storySteps.map((s) => (
            <div key={s.step} className="rounded-2xl bg-emerald/30 p-8">
              <span className="font-display text-3xl text-mint">{s.step}</span>
              <h3 className="mt-2 font-display text-2xl text-canvas">{s.title}</h3>
              <p className="mt-2 text-canvas/80">{s.description}</p>
            </div>
          ))}
        </div>
      </noscript>
    </section>
  );
}

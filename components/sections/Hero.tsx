"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { Phone, ArrowDown } from "lucide-react";
import { heroImage } from "@/lib/data";
import { site } from "@/lib/site";
import { EASE_OUT } from "@/animations/variants";

const headline = ["Premeníme", "obyčajný", "pozemok", "na", "výnimočný", "priestor."];

export function Hero() {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 900], [0, 220]);
  const scaleBg = useTransform(scrollY, [0, 900], [1, 1.15]);
  const yContent = useTransform(scrollY, [0, 700], [0, 120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  // Mouse parallax for floating depth.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  const onMouse = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mx.set((e.clientX / innerWidth - 0.5) * 30);
    my.set((e.clientY / innerHeight - 0.5) * 30);
  };

  return (
    <section
      id="hero"
      onMouseMove={onMouse}
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y: yBg, scale: scaleBg }} className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Moderná záhrada realizovaná tímom Gardenista BB"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/40 to-forest/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas/30 to-transparent" />
      </motion.div>

      {/* Floating accent orbs driven by the pointer */}
      <motion.div
        style={{ x: px, y: py }}
        className="pointer-events-none absolute left-[12%] top-[24%] h-40 w-40 rounded-full bg-mint/20 blur-3xl"
      />
      <motion.div
        style={{ x: useTransform(px, (v) => -v), y: useTransform(py, (v) => -v) }}
        className="pointer-events-none absolute bottom-[20%] right-[14%] h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl"
      />

      <motion.div
        style={{ y: yContent, opacity }}
        className="relative mx-auto max-w-5xl px-5 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-forest/30 px-4 py-2 text-sm font-medium text-mint backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          Záhradné štúdio · {site.city}
        </motion.span>

        <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-light leading-[1.04] tracking-tight text-canvas text-balance">
          {headline.map((word, i) => (
            <span key={i} className="reveal-word">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.5 + i * 0.09 }}
              >
                {word === "výnimočný" || word === "priestor." ? (
                  <span className="italic text-mint">{word}&nbsp;</span>
                ) : (
                  <>{word}&nbsp;</>
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.2 }}
          className="mx-auto mt-7 max-w-xl text-pretty text-base text-canvas/85 md:text-lg"
        >
          Návrh, realizácia a údržba záhrad v Banskej Bystrici a okolí. Od prvej
          čiary v projekte až po posledný zasadený krík.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 1.4 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#kontakt"
            data-cursor
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-mint px-7 py-3.5 font-semibold text-forest transition-transform hover:scale-[1.03]"
          >
            <span className="relative z-10">Nezáväzná cenová ponuka</span>
          </a>
          <a
            href={site.phoneHref}
            data-cursor
            className="inline-flex items-center gap-2 rounded-full border border-canvas/40 px-7 py-3.5 font-semibold text-canvas backdrop-blur-sm transition-colors hover:bg-canvas/10"
          >
            <Phone size={17} />
            Zavolať teraz
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#sluzby"
        aria-label="Posunúť nadol"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-canvas/70"
      >
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-xs tracking-widest"
        >
          SCROLL
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}

"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { EASE_OUT } from "@/animations/variants";

const spanClass: Record<string, string> = {
  wide: "sm:col-span-2",
  tall: "row-span-2",
  normal: "",
};

function ParallaxItem({
  index,
  onOpen,
}: {
  index: number;
  onOpen: (i: number) => void;
}) {
  const project = projects[index];
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => onOpen(index)}
      data-cursor
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: (index % 3) * 0.08 }}
      className={`group relative overflow-hidden rounded-3xl bg-forest/5 ${spanClass[project.span]} ${
        project.span === "tall" ? "min-h-[420px]" : "min-h-[260px]"
      }`}
    >
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-left">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">
          {project.category}
        </span>
        <h3 className="mt-1 font-display text-xl font-light text-canvas md:text-2xl">
          {project.title}
        </h3>
      </div>
    </motion.button>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + projects.length) % projects.length)),
    []
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % projects.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, prev, next]);

  return (
    <section id="realizacie" className="relative bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="Naše realizácie"
          title="Záhrady, ktoré hovoria samy za seba."
          description="Pozrite si výber z našich projektov — od malých predzáhradiek po rozsiahle premeny celých pozemkov."
        />

        <div className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((_, i) => (
            <ParallaxItem key={i} index={i} onOpen={setOpen} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-forest/95 p-4 backdrop-blur-md"
            style={{ zIndex: 300 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Zavrieť"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-canvas/10 text-canvas transition-colors hover:bg-canvas/20"
            >
              <X size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Predchádzajúce"
              className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-canvas/10 text-canvas transition-colors hover:bg-canvas/20 md:left-8"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Ďalšie"
              className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-canvas/10 text-canvas transition-colors hover:bg-canvas/20 md:right-8"
            >
              <ChevronRight size={24} />
            </button>

            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={projects[open].image}
                  alt={projects[open].title}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                  {projects[open].category}
                </span>
                <p className="mt-1 font-display text-2xl font-light text-canvas">
                  {projects[open].title}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { EASE_OUT } from "@/animations/variants";

export function Testimonials() {
  return (
    <section id="referencie" className="relative bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          align="center"
          label="Referencie"
          title="Čo o nás hovoria klienti."
          description="Spokojnosť ľudí, ktorým sme premenili záhradu, je našou najlepšou vizitkou."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              data-cursor
              className="group relative flex flex-col rounded-3xl border border-forest/10 bg-white p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-forest/5"
            >
              <Quote
                size={36}
                className="absolute right-6 top-6 text-mint/40 transition-colors group-hover:text-mint"
                strokeWidth={1.5}
              />
              <div className="flex gap-0.5 text-emerald-400">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-ink">
                „{t.quote}“
              </blockquote>
              <figcaption className="mt-6 border-t border-forest/10 pt-4">
                <span className="block font-display text-lg text-forest">{t.name}</span>
                <span className="text-sm text-ink-muted">{t.location}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

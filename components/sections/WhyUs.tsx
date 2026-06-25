"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { advantages, advantageImage } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { EASE_OUT } from "@/animations/variants";

export function WhyUs() {
  return (
    <section id="preco" className="relative overflow-hidden bg-forest py-24 text-canvas md:py-32">
      {/* Soft floating accents */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-emerald/40 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-mint/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading
            dark
            label="Prečo Gardenista"
            title="Dôvod, prečo nám klienti zverujú svoje záhrady."
            description="Nie sme len realizačná firma. Sme partner, ktorý vás prevedie celým procesom a zostane s vami aj po dokončení."
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-canvas/10 bg-canvas/10 sm:grid-cols-2">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.1 }}
                  className="group bg-forest p-7 transition-colors hover:bg-forest-600"
                >
                  <motion.span
                    initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.1 + 0.15 }}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/15 text-mint transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </motion.span>
                  <h3 className="mt-5 font-display text-xl font-light">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-canvas/70">{adv.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05, clipPath: "inset(8% 8% 8% 8% round 28px)" }}
          whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: EASE_OUT }}
          className="relative aspect-[4/5] overflow-hidden rounded-[28px]"
        >
          <Image
            src={advantageImage}
            alt="Záhradník z tímu Gardenista BB pri práci"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-canvas/15 bg-forest/40 p-5 backdrop-blur-md">
            <p className="font-display text-lg font-light text-canvas">
              „Záhrada nie je projekt. Je to vzťah, ktorý rastie roky.“
            </p>
            <span className="mt-2 block text-sm text-mint">— tím Gardenista BB</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

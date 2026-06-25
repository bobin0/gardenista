"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, ArrowRight, Mail } from "lucide-react";
import { ctaImage } from "@/lib/data";
import { site } from "@/lib/site";
import { RevealText } from "@/animations/RevealText";
import { EASE_OUT } from "@/animations/variants";

export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section id="kontakt" ref={ref} className="relative overflow-hidden bg-forest py-28 md:py-40">
      <motion.div style={{ y }} className="absolute inset-[-12%]">
        <Image src={ctaImage} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-forest/85" />
      </motion.div>

      {/* Animated conic glow */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 opacity-25"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, var(--color-mint), transparent 40%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-sm font-medium text-mint"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-mint" />
          Nezáväzná konzultácia zdarma
        </motion.span>

        <RevealText
          as="h2"
          text="Vaša vysnívaná záhrada začína jedným rozhovorom."
          className="mx-auto mt-7 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-light leading-[1.05] tracking-tight text-balance text-canvas"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-pretty text-canvas/80 md:text-lg"
        >
          Napíšte nám alebo zavolajte. Prídeme sa pozrieť, poradíme a pripravíme
          cenovú ponuku na mieru — úplne nezáväzne.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href={site.phoneHref}
            data-cursor
            className="group inline-flex items-center gap-2 rounded-full bg-mint px-8 py-4 font-semibold text-forest transition-transform hover:scale-[1.03]"
          >
            <Phone size={18} />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            data-cursor
            className="group inline-flex items-center gap-2 rounded-full border border-canvas/30 px-8 py-4 font-semibold text-canvas transition-colors hover:bg-canvas/10"
          >
            <Mail size={18} />
            Napísať e-mail
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

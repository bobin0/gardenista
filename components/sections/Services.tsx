"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import type { Service } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";
import { EASE_OUT } from "@/animations/variants";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = service.icon;

  // 3D tilt that follows the pointer across the card.
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });

  const glowX = useTransform(sry, [-8, 8], ["0%", "100%"]);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 14);
    rx.set(-py * 14);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: (index % 3) * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        data-cursor
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-3xl border border-forest/10 bg-white"
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
          <motion.div
            style={{ left: glowX }}
            className="pointer-events-none absolute top-0 h-full w-32 -translate-x-1/2 bg-mint/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            style={{ transform: "translateZ(40px)" }}
            className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas/90 text-forest backdrop-blur"
          >
            <Icon size={22} strokeWidth={1.7} />
          </div>
        </div>

        <div className="relative p-6" style={{ transform: "translateZ(25px)" }}>
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-light text-ink">{service.title}</h3>
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/5 text-forest transition-all duration-300 group-hover:bg-forest group-hover:text-mint">
              <ArrowUpRight size={18} />
            </span>
          </div>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-muted">
            {service.description}
          </p>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="sluzby" className="relative bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          label="Čo robíme"
          title="Kompletná starostlivosť o vašu záhradu pod jednou strechou."
          description="Od návrhu cez realizáciu až po pravidelnú údržbu. Postaráme sa o každý detail, aby ste sa mohli len tešiť z výsledku."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

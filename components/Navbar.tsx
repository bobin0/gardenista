"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { useActiveSection } from "@/hooks/useActiveSection";

const sectionIds = nav.map((n) => n.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0"
      style={{ zIndex: 200 }}
    >
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-forest/10 bg-canvas/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a
            href="#hero"
            className={`font-display text-xl tracking-tight transition-colors ${
              scrolled ? "text-forest" : "text-canvas"
            }`}
          >
            Gardenista <span className="opacity-60">BB</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      scrolled
                        ? "text-ink/70 hover:text-forest"
                        : "text-canvas/80 hover:text-canvas"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 rounded-full ${
                          scrolled ? "bg-forest/10" : "bg-canvas/15"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all md:inline-flex ${
                scrolled
                  ? "bg-forest text-mint hover:bg-emerald"
                  : "bg-canvas text-forest hover:bg-mint"
              }`}
            >
              <Phone size={15} />
              Zavolať
            </a>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
                scrolled ? "text-forest" : "text-canvas"
              }`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-0 top-full border-b border-forest/10 bg-canvas/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-forest/5 py-4 font-display text-2xl text-forest"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <a
                href={site.phoneHref}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-4 font-semibold text-mint"
              >
                <Phone size={16} /> {site.phone}
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

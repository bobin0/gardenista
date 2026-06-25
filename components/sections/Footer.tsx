import { Facebook, Phone, Mail, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";

const serviceLinks = [
  "Návrh záhrad",
  "Realizácia záhrad",
  "Zavlažovacie systémy",
  "Údržba a kosenie",
  "Terénne úpravy",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-display text-3xl tracking-tight text-canvas">
              Gardenista <span className="text-mint">BB</span>
            </span>
            <p className="mt-4 max-w-sm text-pretty text-canvas/70">
              Návrh, realizácia a údržba záhrad v Banskej Bystrici a okolí.
              Premieňame obyčajné pozemky na priestory, do ktorých sa budete tešiť.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-canvas/10 text-canvas transition-colors hover:bg-mint hover:text-forest"
              aria-label="Facebook Gardenista BB"
            >
              <Facebook size={20} />
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">
              Navigácia
            </h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-canvas/70 transition-colors hover:text-mint"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">
              Služby
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((s) => (
                <li key={s} className="text-canvas/70">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-4 text-canvas/70">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-mint">
                  <Phone size={16} className="text-mint" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 transition-colors hover:text-mint">
                  <Mail size={16} className="text-mint" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="text-mint" />
                {site.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-canvas/10 pt-8 text-sm text-canvas/50 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Všetky práva vyhradené.</p>
          <p>
            Vytvorené s láskou k záhradám v {site.region}.
          </p>
        </div>
      </div>
    </footer>
  );
}

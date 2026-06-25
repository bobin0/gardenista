# Gardenista BB

Prémiový web pre záhradnícku firmu **Gardenista BB** — návrh, realizácia a údržba záhrad v Banskej Bystrici a okolí.

Awwwards-level digitálny zážitok: pinned scroll storytelling, 3D hover karty, parallax galéria s lightboxom, animované počítadlá, smooth scroll a kompletná SEO výbava.

## Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme`)
- **Framer Motion** — reveal, stagger, mouse parallax, layout animácie
- **GSAP + ScrollTrigger** — pinned scroll storytelling
- **Lenis** — smooth scroll, synchronizovaný s GSAP
- **Lucide Icons**

## Lokálny vývoj

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # produkčný build
npm run start    # spustenie produkčného buildu
```

## Štruktúra

```
app/            layout, page, globals.css, robots, sitemap
components/     globálne UI (Navbar, Loader, Cursor, ScrollProgress…)
components/sections/   sekcie stránky (Hero, ScrollStory, Services…)
hooks/          useLenis, useActiveSection, useCounter
animations/     zdieľané motion primitívy (RevealText, Reveal, variants)
lib/            data, site config, JSON-LD
types/          TypeScript typy
```

## SEO

- Open Graph + Twitter card metadáta
- JSON-LD `LandscapingBusiness` (LocalBusiness)
- `robots.txt` + `sitemap.xml` generované Next.js
- sémantický HTML, `lang="sk"`, optimalizované obrázky (AVIF/WebP)

## Poznámky

- Obrázky sú demo z Unsplash — pred ostrým spustením nahraďte vlastnými fotkami realizácií a doplňte `public/og.jpg` (1200×630).
- V `lib/site.ts` upravte telefón, e-mail a doménu.

## Účet

© Gardenista BB

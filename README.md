# Yashoda Lifters — Website

React + TypeScript + Vite + Tailwind CSS, animated with [anime.js v4](https://animejs.com/).

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## What's here

- `src/components/Hero.tsx` — animated SVG crane rig (boom raises, hook lowers, grabs a load, lifts it), word-by-word headline reveal, and a scroll-linked amber glow.
- `src/components/Fleet.tsx` — fleet/service cards with a hook icon that "lifts" on hover, staggered scroll-reveal.
- `src/components/Stats.tsx` — count-up stats plus an animated load-gauge bar on the max-capacity stat.
- `src/components/WhyChooseUs.tsx` — scroll-triggered gray→black headline fill.
- `src/components/Coverage.tsx` — pulsing radar rings from the Wadala HQ pin.
- `src/components/Gallery.tsx` — hover-zoom masonry gallery with a lightbox.
- `src/hooks/useRevealOnScroll.ts` / `useCountUp.ts` — reusable anime.js + IntersectionObserver hooks used across sections.

## Content to swap before launch

All copy in `src/data.ts` (fleet list, stats, testimonials, coverage areas, FAQ) and the contact
details in `src/components/Contact.tsx` / `Footer.tsx` are realistic placeholders — replace with
your real numbers, phone/email, and photos (gallery currently uses placeholder images from
picsum.photos) before going live.

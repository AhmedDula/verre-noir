# Verre Noir — fragrance, as a design concept

A one-page-per-scent fragrance concept built with Next.js 16, Tailwind v4, GSAP, Lenis and raw
Three.js. The hero is a single glass flacon turning under scroll; the type is a serif display
against a plum gradient.

**This is a design concept, not a perfume house.** The six scents, their notes, their volumes and
their prices are invented for this build. There is no shop, no payment step and nothing ships.
Prices are illustrative and marked as such on the scent pages.

**Live demo:** https://verre-noir-jade.vercel.app

Built by [Ahmed Adel](https://ahmedadel.is-a.dev) ·
[GitHub](https://github.com/AhmedDula) ·
[LinkedIn](https://www.linkedin.com/in/ahmed-adel-said)

## Routes

- `/` — hero flacon, the idea, three of six
- `/collection` — the six compositions
- `/scent/[slug]` — one composition: notes pyramid, illustrative price, flacon in its own tint,
  previous/next navigation
- `/notes` — every material, grouped by family, with the compositions that use it
- `/consult` — three questions, a server action scores all six compositions and picks the closest

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind v4 through `@tailwindcss/postcss`, GSAP 3
with `@gsap/react`, Lenis for smooth scroll, Three.js (raw, no react-three-fiber).

## Run

```bash
npm install
npm run dev
```

Production:

```bash
npm run build
npm start
```

Checks (also run in CI on every push and pull request):

```bash
npm run typecheck
npm test
```

## Environment

| Variable   | Purpose                                                                 |
| ---------- | ----------------------------------------------------------------------- |
| `SITE_URL` | Public origin for canonical URLs, Open Graph, robots and sitemap.     |

On Vercel the production URL is detected automatically when `SITE_URL` is unset; set it
explicitly for a custom domain. See `.env.example`. There are no secrets in this project.

## Structure

```
app/
  layout.tsx            fonts, metadata, JSON-LD @graph (CreativeWork, not Organization)
  opengraph-image.tsx   generated 1200x630 share card (also used for Twitter)
  not-found.tsx         404 in the same visual identity
  globals.css           @theme tokens, @utility label / display / room, focus styles
  robots.ts sitemap.ts  built from the same data module
  (site)/
    layout.tsx          skip link + Smooth + Navbar + Footer
    page.tsx            Hero, the idea, three of six
    _components/        Hero, FlaconScene (+ lazy FlaconCanvas), Navbar, Footer, Smooth, ConsultForm
    data/scents.ts      the six compositions, families, note index (typed)
    data/consult.ts     pure consult scoring, unit-tested
    actions/consult.ts  server action: validates input, returns { success, message, slug, name }
    collection/ notes/ consult/ scent/[slug]/
lib/
  site.ts               site URL resolution + per-route metadata helper
  format.ts             illustrative price formatting
tests/                  node:test suites for the data integrity and consult scoring
```

## 3D

`FlaconScene.tsx` builds the flacon from three lathes (glass, liquid, cap parts) with
`MeshPhysicalMaterial` transmission for the glass, a reflective stage and drifting dust. Scroll
turns the bottle and lifts the camera; pointer position adds a small parallax. The canvas is
decorative (`aria-hidden`), loads lazily off the critical path, pauses while off-screen, stays
still under `prefers-reduced-motion`, and disposes every geometry, material, texture and the
WebGL context on unmount. If WebGL is unavailable, the room gradient remains.

## Accessibility & motion

- `prefers-reduced-motion` disables smooth scrolling, the GSAP intro/scrub and the flacon's
  rotation and parallax.
- Skip-to-content link, `aria-current` on the active nav item, a visible gold focus ring on
  every interactive element, and an `aria-live` region announcing the consult result.

## Consult scoring

Family, weight and room each carry up to +2, so no single answer decides alone: ask for leather
that sits close to skin in cold air and the answer is a light, cold composition, not the
leather. The scoring is a pure function (`app/(site)/data/consult.ts`) with tests proving every
question changes some outcomes.

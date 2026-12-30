# Beta Bera — website

The Beta Bera creative studio site: a warm, golden-light one-pager built with Next.js 16,
React 19, Tailwind CSS v4, GSAP and Lenis.

Live at **https://betabera.vercel.app**

## Sections

- **Intro** — greeting curtain ("hello / ഹലോ / hola / ciao / beta bera") that opens into the site.
- **Hero** — "We make brands glow." over the sunrise film, with the sun set by scroll.
- **Studio** — the studio statement, with the Beta Bera "B" built up from the brand kit.
- **Portal** — "Beta Bera / step inside" gateway into the services and work.
- **Services** — nine capabilities (Creative, Production, Motion 3D, VFX, CGI Ads, Strategy,
  Growth, Social, Branding) on a scroll-driven fan, one lit at a time.
- **Work** — Solstice, Marigold, Tide and Kiln.
- **Approach** — four steps, one warm thread: Listen, Sketch, Make, Grow.
- **Contact** — start a project at `hello@betabera.studio`.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 (`@tailwindcss/postcss`) · `tw-animate-css` · shadcn-style primitives
- GSAP + ScrollTrigger (`@gsap/react`) and Lenis for motion and smooth scroll
- `@vercel/analytics` on production

## Local development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
```

Package manager: `pnpm` (see `packageManager` in `package.json`).

## Structure

```
app/
  layout.tsx        fonts (Bricolage Grotesque, Manjari, Playwrite), metadata, icons
  page.tsx          section composition inside the experience provider
  globals.css       palette tokens, theme, grain, mask + corner language
components/
  experience/       provider (Lenis + intro state), intro, header, reveal-text, magnetic
  sections/         hero, studio, portal, services, work, approach, contact
  ui/               button
lib/
  motion.ts         GSAP + ScrollTrigger registration
  utils.ts          class name helper
public/
  brand/            mark, pattern, backdrop
  video/            hero sunrise + portal films and posters
  work/             Solstice, Marigold, Tide, Kiln stills
```

## Deployment

Pushes to `main` on `meshahank/betabera` deploy to production on Vercel (project `betabera`).

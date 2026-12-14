# Resonance

A responsive marketing site for the **Resonance Aura Pro II** headphones, built with Next.js and Tailwind CSS from a Figma design.

**Live demo → [resonance-aura.vercel.app](https://resonance-aura.vercel.app)**

<p>
  <img src="docs/preview-desktop.webp" alt="Resonance home page on desktop" width="72%" />
  &nbsp;
  <img src="docs/preview-mobile.webp" alt="Resonance home page on mobile" width="22%" />
</p>

## Highlights

- **Faithful to the design.** The three pages match the Figma frames at both breakpoints, 1280px and 420px, down to the page heights (e.g. Tech Specs 4621px, Compare 2410px / 2423px). Colors, radii, typography and line heights come from the file.
- **Responsive between the frames.** Tablet sizes aren't designed, so layouts scale from the desktop proportions (`min(180px, 14.06vw)`…) or switch at sensible breakpoints instead of breaking.
- **Interactive where the design implies it.**
  - Colorway picker: the selected color rotates to the center of the carousel. The swatches form an accessible radio group with arrow-key navigation, and touch users can swipe.
  - Horizontal carousels with scroll snapping, mouse drag and keyboard scrolling.
  - Mobile navigation menu.
  - Scroll-triggered reveals, all disabled under `prefers-reduced-motion`.
- **Accessible.** Semantic landmarks and headings, skip link, visible focus states, labelled controls and live regions, plus descriptive alt text on every image.
- **Fast.** Every route is statically prerendered. Images ship as AVIF/WebP through `next/image` (the Figma exports went from ~35 MB of PNG to 1.6 MB of source assets), and fonts are self-hosted with `next/font`.
- **SEO-ready.** Per-page metadata, canonical URLs, Open Graph image, sitemap and robots.

## Tech stack

- [Next.js 16](https://nextjs.org) — App Router, React Server Components, Cache Components
- [Tailwind CSS v4](https://tailwindcss.com) — design tokens declared in `@theme`
- TypeScript, ESLint
- Deployed on [Vercel](https://vercel.com)

## Project structure

```
app/                  Routes, layout, metadata, sitemap and robots
components/
  layout/             Site header (with mobile menu) and footer
  home/               Home page sections
  tech-specs/         Tech Specs page sections
  compare/            Comparison table
  ui/                 Shared primitives: buttons, swatches, carousel, reveal…
lib/                  Content and configuration (products, colorways, specs)
assets/               Optimized images and icons exported from Figma
```

Content lives in `lib/` and is separate from presentation: updating a spec, a price or a comparison row means editing data, not markup.

## Getting started

Requires [Bun](https://bun.sh) (or Node.js 20+ with your package manager of choice).

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                  |
| --------------- | ---------------------------- |
| `bun dev`       | Start the development server |
| `bun run build` | Create a production build    |
| `bun start`     | Serve the production build   |
| `bun lint`      | Lint the project             |

### Environment variables

| Variable               | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used in metadata and the sitemap. Defaults to the Vercel production URL. |

## Credits

- Design: ["Headphones Website"](https://www.figma.com/community/file/1509422144455807630/headphones-website) by Anima and Ognjen Krackovic (Figma Community)
- Development: Max Baile

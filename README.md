# Bhootnath Visitor Website

A static, multilingual visitor website for **Bhootnath** (near Belagavi, Karnataka), independently operated by **Shree Bhoothnath General Stores (SBGS)**.

This project is built with [Astro](https://astro.build/) (static output) and TypeScript.

## What is included

- Homepage (`/`) with destination and SBGS information
- Dedicated catalogue page (`/catalogue`) as a CMS-deferred shell
- Multilingual routes: English (`/`), Kannada (`/kn/`), Hindi (`/hi/`), Marathi (`/mr/`)
- Time-based 360° panorama hero (local visitor time) with pause/reduced-motion/fallback handling
- Configurable site/visitor/social/panorama settings
- Storybook-style SVG placeholders for illustrations and clearly labeled photo placeholders

## Local development

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm

### Install

```bash
npm install
```

### Run dev server

```bash
npm run dev
```

### Build (type check + static build)

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Tests

```bash
npm test
```

## Project structure

```text
public/
  favicon/                 # Favicon and web manifest
  images/
    bhootnath/             # Realistic Bhootnath photos (add originals here)
    sbgs/                  # SBGS storefront/illustrations and category SVGs
    panorama/              # Time-of-day 360 equirectangular panoramas
    catalogue/             # Future catalogue images (if needed)
    placeholders/          # Clearly labeled placeholder assets
  robots.txt
  sitemap.xml

src/
  components/
    layout/                # Header, Footer
    home/                  # Homepage sections (Hero, Intro, Discover, Visit, SBGS, Categories, Social)
    catalogue/             # Catalogue page shell
  content/
    messages.ts            # Localized UI/content strings (en/kn/hi/mr)
    site.ts                # Business/contact/map/social/visitor config
    panoramas.ts           # Panorama time slots and asset paths
  layouts/
    BaseLayout.astro       # Shared HTML shell, SEO metadata, schema
  lib/
    i18n.ts                # Locale helpers and route switching
    panorama-schedule.ts   # Local-time slot selection (tested)
  pages/
    index.astro            # EN homepage
    catalogue.astro        # EN catalogue
    [lang]/index.astro     # Localized homepages
    [lang]/catalogue.astro # Localized catalogue pages
  styles/
    tokens.css             # Design tokens
    global.css             # Global styles and utilities
  types/
    content.ts             # Shared types

tests/
  panorama-schedule.test.ts
```

## Content and asset configuration

### Business/site config

Edit: `src/content/site.ts`

- Phone/contact (displayed discreetly in footer)
- Google Maps URL
- Social links (empty string hides a link)
- Visitor info notes (indicative fees/hours)

### Panorama assets (time-based hero)

Edit: `src/content/panoramas.ts`

Place original equirectangular 360° images in `public/images/panorama/` using the configured names (or update the config):

- `bhootnath-morning-360.jpg`
- `bhootnath-afternoon-360.jpg`
- `bhootnath-evening-360.jpg`
- `bhootnath-night-360.jpg`

The hero selects a scene using the visitor's **local device time** and configurable hour boundaries. If an image is missing, the hero falls back to a clearly labeled placeholder.

### Bhootnath photos

Place original realistic photos in: `public/images/bhootnath/`

Then update image references in `src/components/home/Discover.astro` (or move to a content config if you expand the gallery).

### SBGS storefront image

Replace `public/images/sbgs/storefront-illustration.svg` with an original storefront photo/illustration (same filename) or update the path in `src/components/home/SbgsIntro.astro`.

### Category illustrations

Current illustrated SVGs are in `public/images/sbgs/`:

- `cat-cold-drinks.svg`
- `cat-ice-creams.svg`
- `cat-snacks.svg`
- `cat-biscuits.svg`
- `cat-chocolates.svg`

Replace with final consistent artwork using the same filenames for easy swaps.

## Catalogue (CMS deferred)

`/catalogue` is intentionally a shell. The future CMS/embed integration point is isolated in:

- `src/components/catalogue/CataloguePage.astro` (`#catalogue-embed`)

No product database, ordering, or payment flow is implemented.

## Deployment

This is a static site (`dist/` output).

1. Set the real production domain in:
   - `astro.config.mjs` (`site`)
   - `src/content/site.ts` (`siteUrl`)
   - `public/robots.txt` and `public/sitemap.xml` (sitemap URL/domain)
2. Run `npm run build`
3. Deploy the `dist/` folder to static hosting (Cloudflare Pages / Netlify / Vercel static / similar)

## Notes / limitations

- English is the default locale. Kannada/Hindi/Marathi translations are included for key UI/content but should be reviewed by native speakers before launch.
- Visitor information is based on local observations and is labeled as non-official in the UI.
- Panorama is implemented with a lightweight canvas-based equirectangular panner (no heavy panorama dependency). It supports horizontal auto-pan, drag, pause/play, reduced-motion, and graceful fallback.
- No analytics or third-party embeds are loaded by default except optional map iframe (loaded only after user action).

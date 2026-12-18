# Sentinel Vision — Website

New website for [sentinel-vision.com](https://sentinel-vision.com), rebuilt from the WordPress/Divi site with **Astro** and **Tailwind CSS v4**.

## Work In Progress

This website is still a draft and a preview.

## Getting started

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check (astro check) + static build to dist/
npm run preview   # serve the production build
```

Requires Node 22+.

## Project structure

```
src/
  layouts/BaseLayout.astro    # <head>, SEO/OG meta, header + footer
  components/
    Header.astro              # sticky header, mega menu, mobile drawer
    Footer.astro              # contacts, socials, certifications, legal links
    LanguageSwitcher.astro
    ui/                       # Button, SectionHeading
    home/                     # homepage sections
  data/
    navigation.ts             # menu tree, phone numbers, socials, legal links
    home.en.ts                # all homepage copy + image imports (English)
    solutions.ts              # Solutions hub + category pages (copy, SEO, grouping)
  content/solutions/*.json    # one file per solution detail page (/project/<slug>/)
  content.config.ts           # schema for the content collections
  lib/solutions.ts            # helpers to query solutions
  pages/
    index.astro               # homepage
    solutions/index.astro     # /solutions/
    solutions/[category].astro# /solutions/products/, /solutions/cognex-equipments/, …
    project/[slug].astro      # /project/<slug>/ detail pages
  i18n/
    ui.ts                     # UI strings per language + published languages
    utils.ts                  # getLangFromUrl, useTranslations, localizePath
  assets/images/              # source images (optimized at build time by astro:assets)
  styles/global.css           # Tailwind theme tokens (brand colours, fonts)
public/                       # favicons, video, PDFs, robots.txt
```

## Brand tokens

Defined in `src/styles/global.css` (`@theme`):

- `brand-*` — teal scale around `#00968f` (`brand-500`). Use `brand-600` for filled buttons with white text (AA contrast).
- `ink`, `ink-soft`, `muted`, `surface` — neutrals.
- `font-display` (Montserrat) for headings, `font-sans` (Open Sans) for body. Fonts are self-hosted via Fontsource.

## Languages

URLs follow the current site: English at `/`, Portuguese at `/pt/`, Spanish at `/es/` (Astro i18n, `prefixDefaultLocale: false`).

Only English is published for now. To add a language:

1. Fill in the strings for it in `src/i18n/ui.ts`. Missing keys fall back to English.
2. Copy `src/data/home.en.ts` to `home.pt.ts` and translate it.
3. Create `src/pages/pt/index.astro` that renders the homepage with the PT data.
4. Add the code to `publishedLangs` in `src/i18n/ui.ts`. This enables it in the switcher and adds `hreflang` tags.

## Adding pages

Internal links already point at the current site's paths (`/solutions/`, `/project/vision-core/`, …). They will 404 locally until those pages are migrated. Create the page at the same path under `src/pages/` and wrap it in `BaseLayout`.

## Solutions pages

Each solution page (e.g. `/project/3d-laser-scan/`) is a JSON file in `src/content/solutions/`. The schema is in `src/content.config.ts`. Sections render only when they have data:

- `intro`, `heroImage` (+ `heroCutout`: `true` for transparent product shots, which are shown on a light background)
- `highlights`: the 4 feature cards
- `blocks`: alternating text + image sections with bullet points
- `specs`: technical specification cards
- `datasheet`: PDF in `public/docs/datasheets/`, gated behind an email field
- `video`: YouTube id (loads only on click)
- `related`: slugs of related solution pages

To add a solution, drop a new JSON file and its images in `src/assets/solutions/<slug>/`. It then appears automatically in its category page, the hub, and anywhere it's listed in `related`.

## Contact form

The backend has not been chosen yet. Set `PUBLIC_CONTACT_FORM_ENDPOINT` (see `.env.example`) to a URL that accepts `POST` form data. Without it, the form validates but shows a "not connected yet" message.

## Migration status

- [x] Homepage
- [x] Solutions: hub, 6 category pages, 24 detail pages
- [x] Software hub + Vision Core, KAI Maker, GUI Builder, HMI Statistics (`category: "software"` in `src/content/solutions/`)
- [x] Industries: hub + 10 pages (`src/content/industries/*.json`, also served at `/project/<slug>/`)
- [x] About (`src/data/about.en.ts`) and Projects & ID (`src/data/rd-projects.ts`)
- [ ] Blog, incl. the 4 R&D project posts linked from Projects & ID
- [x] EyePick3D (`/project/eyepick3d/`, copy in `src/data/eyepick3d.ts`, listed in Products via `extras` in `src/data/solutions.ts`)
- [x] Humanoids landing (`/solutions/humanoids/`, copy in `src/data/humanoids.ts`), with Fixed and Mobile Humanoids nested at `/solutions/humanoids/<slug>/` (old `/project/` URLs redirect, see `astro.config.mjs`). Orchestration platform name still pending: set `platform.name`
- [x] Contacts (offices in `src/data/offices.ts`, form shared with the homepage)
- [ ] Legal pages (privacy, cookies, suppliers, ISO certificate)
- [ ] PT / ES translations

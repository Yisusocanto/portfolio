# Jesús Ocanto — Personal Portfolio

Personal portfolio website for **Jesús Ocanto**, Full-Stack Software Engineer building production web platforms, async APIs, CLI/TUI systems, and mobile applications.

## Features

- **Bilingual EN / ES Architecture**: Full English (`/`) and Spanish (`/es`) routes with automatic browser/system language detection on first visit, `localStorage` persistence, and manual `EN | ES` switching that preserves the active route.
- **Technical SEO & Structured Data**: Dynamic canonical URLs, `hreflang` (`en`, `es`, `x-default`), multilingual XML sitemap (`sitemap.xml` with `xhtml:link`), Open Graph / Twitter cards, and Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, `CreativeWork`, `BreadcrumbList`).
- **Editorial Design System**: Warm Parchment (`#fdfaf3`) and Cocoa Ink (`#472425`) light/dark themes, zero-FOUC theme initialization, scroll-reveal animations honoring `prefers-reduced-motion`, and cross-document view transitions.

## The Stack

- **Framework:** [Astro](https://astro.build/) (Static generation & MDX Content Collections)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** `@lucide/astro` & `astro-icon` (`@iconify-json/simple-icons`)
- **Analytics:** Vercel Web Analytics

## Adding or Translating a Case Study

Case studies live in `src/content/projects/` partitioned by locale:

- `src/content/projects/en/<slug>.mdx`
- `src/content/projects/es/<slug>.mdx`

Both files share the same `<slug>`. Ordering is controlled in `src/lib/projects.ts` (`WORK_ORDER` and `PROJECT_ORDER`). If an `es/` entry is missing for a slug, `getProjects("es")` automatically falls back to the `en/` entry.

## Running Locally

```bash
pnpm install
pnpm dev
```

Useful scripts:

- `pnpm build` — Build production static site into `dist/`
- `pnpm check` — Run `astro check` and TypeScript validation
- `pnpm favicons` — Regenerate `.ico`, Apple Touch, and PWA icons from `public/favicon.svg`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

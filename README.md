# Mahin Raza — DevOps & Cloud Engineer Portfolio

Minimalist personal DevOps, Cloud & Site Reliability Engineering portfolio built with **Astro 5 + Tailwind CSS + TypeScript** and configured for zero-database static deployment on **Cloudflare Pages** at [`https://mahinraza.com`](https://mahinraza.com).

Designed as a cohesive companion to [`https://blogs.mahinraza.com`](https://blogs.mahinraza.com).

---

## Key Features

- **Minimalist Single-Screen Layout:** Clean typographic identity, bold vertical link list with smooth slide-and-arrow hover transitions (inspired by `nawazdhandala.com`), and direct contact note.
- **Unified Brand & Theme System:** Preserves the Slate + Teal engineering aesthetic, typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), and zero-FOUC Dark/Light theme toggle shared with `blogs.mahinraza.com`.
- **Interactive DevOps Terminal:** Browser-based shell (`mahin@cloud-node:~/portfolio`) supporting both one-click preset chips and typed commands (`whoami`, `skills`, `blogs`, `contact`, `theme`, `help`, `clear`), plus `/` quick focus.
- **Automatic Blog Sync (`blogs.mahinraza.com`):** Pre-loads recent articles at build time (with offline fallback) and progressively refreshes the terminal's `blogs` feed in the browser whenever new articles go live.
- **Full SEO & Structured Data:** Canonical URLs, OpenGraph & Twitter cards, `ProfilePage` + `Person` JSON-LD schema, `/sitemap-index.xml`, `robots.txt`, and Cloudflare Pages `_headers` & `_redirects`.

---

## Customizing Content

All profile details, primary links, and fallback blog entries live in a single strongly typed file:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

---

## Project Structure

```text
.
├── .github/workflows/
│   └── ci.yml                       # Automated Astro build verification on push/PR
├── public/
│   ├── favicon.svg                  # Brand terminal icon (>_ )
│   ├── gpg.txt                      # Public OpenPGP key block
│   ├── og-default.png               # 1280x720 OpenGraph preview card
│   ├── robots.txt                   # Crawler rules + sitemap pointer
│   ├── _headers                     # Cloudflare Pages security & cache headers
│   └── _redirects                   # Convenience redirects (/projects, /blog, /github, /gpg)
├── src/
│   ├── components/
│   │   └── InteractiveTerminal.astro# Interactive zsh shell
│   ├── data/
│   │   └── portfolio.ts             # Single source of truth for all portfolio content
│   ├── layouts/
│   │   └── BaseLayout.astro         # HTML head, SEO, JSON-LD & theme toggle
│   ├── lib/
│   │   └── blogs.ts                 # Build-time blog loader with offline fallback
│   ├── pages/
│   │   ├── index.astro              # Minimalist single-page portfolio + terminal
│   │   └── 404.astro                # Minimalist 404 page
│   └── styles/
│       └── global.css               # Typography, dot-grid, link transitions & scrollbars
├── astro.config.mjs                 # Static output & sitemap configuration
└── wrangler.jsonc                   # Cloudflare Pages configuration
```

---

## Local Development

Requires **Node.js 20+**:

```bash
# Install dependencies
npm install

# Start local dev server at http://localhost:4321
npm run dev

# Build production static site into ./dist
npm run build
```

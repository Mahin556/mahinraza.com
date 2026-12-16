# Portfolio Website Development & Blog Integration

Created a dedicated **DevOps & Cloud Engineering Portfolio** at [mahinraza.com](https://mahinraza.com) and updated the existing blog at [blogs.mahinraza.com](https://blogs.mahinraza.com) to integrate both platforms.

The portfolio is built using **Astro 5, Tailwind CSS, and TypeScript**, with a static architecture designed for deployment on Cloudflare Pages. It follows the same Slate & Teal design system, typography, and dark/light theme as the blog.

---

## 1. Portfolio Website — `mahinraza.com`

Developed a dedicated portfolio to showcase DevOps and Cloud Engineering skills, technical projects, engineering experience, and technical writing.

### Technology Stack

- **Framework:** Astro 5
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Hosting:** Cloudflare Pages
- **Architecture:** Static site (zero database dependency)

### Key Features

#### 1.1 Centralized Configuration
- Created `src/data/portfolio.ts` as the main configuration file.
- Centralized profile information, availability, social links, engineering domains, technical skills, projects, and delivery workflow.
- Added fallback blog entries for cases where the live blog feed is unavailable.

#### 1.2 Interactive Hero & Terminal
- Created an interactive terminal component at `src/components/InteractiveTerminal.astro`.
- Added a simulated terminal environment (`mahin@cloud-node:~/portfolio`).
- Supported commands:
  - `whoami`
  - `skills`
  - `projects`
  - `blogs`
  - `contact`
  - `theme`
  - `help`
  - `clear`
- Added one-click command presets and typed command execution.

#### 1.3 Engineering Domains
Added dedicated sections highlighting four core engineering areas:

- Cloud Infrastructure & Infrastructure as Code
- Kubernetes & Containerization
- Observability & Site Reliability Engineering
- CI/CD & Linux Automation

#### 1.4 Interactive Technology Stack
- Created a filterable technology matrix.
- Added category-based navigation to explore technical skills.
- Included technologies such as AWS, GCP, Kubernetes, Terraform, Prometheus, OpenTelemetry, Helm, Argo CD, Linux, Go, Python, and Bash.

#### 1.5 Projects Showcase
- Created reusable project cards in `src/components/ProjectCard.astro`.
- Developed a dedicated projects page at `/projects/`.
- Implemented live keyword search and category-based filtering.
- Organized engineering projects for easier discovery.

#### 1.6 Engineering Workflow & SRE Principles
- Added a four-stage GitOps and SLO-oriented delivery workflow.
- Highlighted engineering principles focused on automation, reliability, scalability, and maintainability.

#### 1.7 Automatic Blog Integration
- Implemented blog integration using `src/lib/blogs.ts`.
- Added client-side fetching of the blog search index:
  `https://blogs.mahinraza.com/search-index.json`
- Newly published blog posts automatically appear on the portfolio without requiring manual updates.

#### 1.8 Command Palette
- Created `src/components/CommandPalette.astro`.
- Added keyboard shortcuts:
  - `/`
  - `Ctrl + K`
  - `⌘ + K`
- Supports quick navigation, project and blog search, theme switching, and email copying.

#### 1.9 SEO, Social & Deployment Configuration
Implemented the following supporting components and configurations:

- SEO and metadata management.
- OpenGraph preview image (`1280 × 720`).
- Custom favicon.
- Custom 404 page.
- Cloudflare Pages headers and redirects.
- Wrangler configuration.
- GitHub Actions CI workflow.
- Project documentation in `README.md`.

**Important files:**
- `src/layouts/BaseLayout.astro`
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/pages/404.astro`
- `public/og-default.png`
- `public/favicon.svg`
- `public/_headers`
- `public/_redirects`
- `wrangler.jsonc`
- `.github/workflows/ci.yml`

---

## 2. Blog Website Updates — `blogs.mahinraza.com`

Updated the existing blog to use the new portfolio URL and established cross-origin access for automatic blog feed integration.

### 2.1 Portfolio URL Updates

Replaced the previous portfolio references with:

`https://mahinraza.com`

Updated the following files:

| File | Changes |
|---|---|
| `src/lib/site.ts` | Updated `portfolioUrl`. |
| `Authors.json` | Updated the author's `websiteUrl`. |
| `src/components/Header.astro` | Enabled the Portfolio link on desktop and updated the mobile navigation link. |
| `src/components/Footer.astro` | Updated the brand link and added Portfolio under the Directory section. |
| `src/pages/index.astro` | Updated the portfolio link in the `whoami.yaml` hero card. |
| `src/pages/posts/[slug].astro` | Added a Portfolio link to the author bio section of individual blog posts. |

### 2.2 Cross-Origin Resource Sharing (CORS)

Updated `public/_headers` to allow the portfolio website to access the blog's public search index and RSS feed.

Configured the following endpoints:

- `/search-index.json`
- `/rss.xml`

Added the response header:

`Access-Control-Allow-Origin: *`

This allows the portfolio website to fetch blog content directly from the blog domain without browser cross-origin restrictions.

---

## 3. Final Architecture

The two websites now work together as a connected personal engineering platform.

| Platform | Purpose | URL |
|---|---|---|
| Portfolio | Professional profile, skills, projects, and engineering showcase | [mahinraza.com](https://mahinraza.com) |
| Blog | Technical articles, documentation, experiments, and engineering learnings | [blogs.mahinraza.com](https://blogs.mahinraza.com) |

### Integration Flow

1. The portfolio fetches `search-index.json` from the blog.
2. The blog provides public cross-origin access through its response headers.
3. Newly published articles automatically appear in the portfolio's writing section.
4. Both websites provide navigation links to each other.
5. Individual blog posts include a link back to the portfolio.

---

## 4. Outcome

- Created a dedicated professional DevOps & Cloud Engineering portfolio.
- Established a consistent design system across the portfolio and blog.
- Added interactive terminal, command palette, project filtering, and technology exploration.
- Integrated automatic blog content synchronization.
- Updated portfolio references across the blog.
- Configured cross-origin headers for public blog feeds.
- Established a connected personal brand and technical content platform.

**Result:** A unified personal engineering platform where the portfolio showcases technical capabilities and projects, while the blog documents technical knowledge, hands-on experiments, and engineering solutions.

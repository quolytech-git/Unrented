<p align="center">
  <img src="docs/unrented.svg" alt="Unrented: tools you own, not rent. Coming soon." width="100%" />
</p>

> **Coming soon.** Unrented is still being built.

# Unrented — Tools you own, not rent.

**Unrented** is the open-source division of **QuolyTech** (`quolytech.com/unrented/`). It holds QuolyTech's free, open-source tools built for teams done with recurring per-seat SaaS subscriptions.

> *"Tools you own, not rent."*

## Key Features

- **Open-Source Tools Catalog** (`/unrented/work`): Searchable, filterable by category and AI mode (`No AI needed`, `Local / BYO Key`, `API / llms.txt`), with approval ratings, 7-day install counts, and monthly SaaS savings.
- **Full Tool Setup Guides** (`/unrented/work/:slug`): Step-by-step terminal commands (`git clone`, `docker compose up -d`), one-click `COPY` buttons, required environment variables, and `Compared with` cost breakdowns.
- **Admin CMS Dashboard** (`/unrented/admin`): Editorial command center with persistent obsidian sidebar, live KPIs, 7-day install distribution chart, activity log, full Create/Edit/Duplicate/Delete tool editor with live card preview, community repo approval queue, builder verification, and live `sitemap.xml` & `llms.txt` generator.
- **Unrented Guide & FIFA-Style Intro Tutor**: Context-aware assistant (`ASSIST / GUIDE`) with a spotlight walkthrough across the site and step-by-step setup coaching inside every tool page.
- **Unrented Film Reel & Live Savings Ticker**: Interactive 4-chapter motion reel (`PLAY / PAUSE`, `MUTE / UNMUTE`), catalog-based savings estimate, and Paid → Free replacement pills.
- **Editorial Motion System**: Initial curtain loading screen, smooth route-switch crossfades (`RouteTransition`), scroll-scrubbed word reveals, 3D click-to-flip cards, and `prefers-reduced-motion` support.

## Routes

- `/unrented/` — Home overview, Film Reel, Featured Tools, Savings Ticker, Dual-Audience Switcher, FAQ
- `/unrented/work` — Open-source tools catalog with search & AI-mode filters
- `/unrented/work/:slug` — Tool detail, `Compared with` savings, and step-by-step self-host setup guide
- `/unrented/pricing` — `$0` self-hosted vs. shared AI balance & interactive team savings calculator
- `/unrented/builders` & `/unrented/u/:handle` — 5-tier Builder Ladder (`100` → `100K` weekly users), leaderboard & builder profiles
- `/unrented/developers` — OpenAI/Anthropic API examples, model aliases & quickstart `curl`
- `/unrented/services` — Open-source tools, done-for-you setup, SaaS migration & custom builds
- `/unrented/support` — Tool-specific bug reports & billing guidance
- `/unrented/contact` — Dual-mode `Drop a Paid App` & `Submit a Repo` form
- `/unrented/login` & `/unrented/signup` — Editorial authentication page
- `/unrented/admin` — Full Admin CMS Dashboard

## Tech Stack

- **React 19** + **Vite 6**
- **Framer Motion 12**
- **React Router DOM 7**
- **Typography**: `Inter Tight` & `Geist Mono`

## Getting Started

Clone the private [PHP API](https://github.com/quolytech-git/Unrented-api) and [MariaDB schema](https://github.com/quolytech-git/Unrented-db) alongside this frontend. Follow the [Hostinger and local setup guide](HOSTINGER.md) to import the MariaDB schema, configure PHP 8.2+, and run the local API before starting Vite.

```bash
npm ci
npm run dev
```

## Production Build

```bash
npm run build:hostinger
```

For a frontend-only build use `npm run build`. For Hostinger use the combined build above. Upload the contents of `dist/`, including `.htaccess`, to `public_html/unrented/`. Keep database credentials outside the web root.

## Licence

[MIT](LICENSE) © 2026 QuolyTech

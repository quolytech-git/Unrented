# Unrented — Tools you own, not rent.

**Unrented** is the open-source division of **QuolyTech** (`quolytech.com/unrented/`). It holds QuolyTech's free, open-source tools built for teams done with recurring per-seat SaaS subscriptions.

> *"Tools you own, not rent."*

## About Unrented

- **100% Open-Source Code**: MIT-licensed software you can inspect, clone, self-host, and extend.
- **Zero Lock-In**: Your database, backups, custom domains, and API keys live on your own infrastructure.
- **Included Catalog**:
  - **QuolyCRM** — Self-hosted open-source CRM (`/unrented/work/quoly-crm-open-source`)
  - **QuolyForms** — Privacy-first form builder & webhook router (`/unrented/work/quoly-forms-builder`)
  - **Pulse Analytics** — Cookie-free, sub-2KB web analytics (`/unrented/work/quoly-pulse-analytics`)
  - **Flow Runner** — Event-driven workflow automation engine (`/unrented/work/quoly-flow-automations`)
  - **QuolyDocs** — Markdown-native team wiki with `sitemap.xml` & `llms.txt` export (`/unrented/work/quoly-docs-knowledge`)

## Routes

- `/unrented/` — Unrented overview & featured catalog
- `/unrented/work` — Open-source tools catalog
- `/unrented/work/:slug` — Tool details & deliverables
- `/unrented/services` — Open-source tools, managed setup, SaaS migration & custom extensions
- `/unrented/studio` — About Unrented & QuolyTech open-source ethos
- `/unrented/blogs` — Engineering notes & essays
- `/unrented/contact` — Project & deployment inquiry form
- `/unrented/legal` — Privacy policy, terms & cookie notice

## Tech Stack

- **React 19** + **Vite 6**
- **Framer Motion 12**
- **React Router DOM 7**
- **Typography**: `Inter Tight` & `Geist Mono`

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

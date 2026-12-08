# Unrented — Scraped Logic, Ideas & UI Structure Mapping

> **Source analyzed:** `https://publikhq.com/` (every header, body, footer, and detail route)  
> **Target:** **Unrented** (`quolytech.com/unrented/`) — *"Tools you own, not rent."*  
> **UI Rule:** Keep all existing Unrented/Kontra layouts, colours (`#f4efe8`, `#0b0b0b`, `#151515`, `#ff4d1d`), fonts (`Inter Tight`, `Geist Mono`), spacing, and animations intact.

---

## 1. Scraped Logic & Ideas from PublikHQ

| PublikHQ Route | Core Logic & Mechanics | Key Ideas to Adopt for Unrented |
| :--- | :--- | :--- |
| **`/` (Home)** | Dual-persona toggle (`I use apps` / `I build apps`), `[Tool] replaces [Paid App]` pills, live-ticking savings counter (`installs × monthly top-plan price`), Top 10 7-day installs row. | Use `"Tools you own, not rent."` + direct `[Tool] replaces [Paid App]` framing, live savings math, and clear user vs. builder paths. |
| **`/apps` (Browse)** | Instant search, AI-mode pills (`Any`, `No AI needed`, `AI online`, `AI local`), OS-guessed Platform filter, Category filter, expandable measurement formulas (`?`), personal `"Next up for you"` queue. | Rich tool catalog filtering by **Category**, **AI Requirement** (`No AI`, `Local`, `BYO Key`), and **Search** inside `/unrented/work`. |
| **`/earn` (Builder Ladder)** | 5-tier weekly-user ladder (`Rising 100`, `Breakout 1K`, `Hit 2.5K`, `Star 10K`, `Legend 100K`), deduplicated 7-day active user counting (excluding builder's own use). | Future QuolyTech contributor/maintainer recognition & install milestone badges. |
| **`/pricing` (Shared Balance)** | Median paid app (`$22.99/mo`) vs. shared balance (`$4.33/mo`), 50/50 markup split with developers, non-expiring top-up packs, Stripe pass-through transparency. | Clear **"Compared with"** cost breakdown (`$150/mo SaaS` vs. `$0/mo self-hosted`) on every tool and service view. |
| **`/submit` (Publish Repo)** | Coding-agent-first setup prompt (`curl .../skills/setup.md`) + manual GitHub URL preview flow where sign-in is deferred until Publish. | Add a **"Submit Open-Source Repo"** mode in `/unrented/contact` with GitHub URL input and instant preview. |
| **`/report` & `/support#billing`** | App-specific bug report selector + screenshots, and self-serve cancellation/refund clarity. | App-specific selector in `/unrented/contact` and transparent FAQ answers in `FaqSection`. |
| **`/<app>` (Tool Detail)** | Verification badge (`scanned for malware`), `replaces [Paid App] ($X/mo)`, approval `%`, 7-day installs, upvote/downvote toggle, OS-aware install button, local vs. API quality/cost table. | Enrich `/unrented/work/:slug` with `Compared with` monthly savings, approval `%`, install count, interactive upvote button, and Docker/GitHub clone command. |

---

## 2. How It Maps Into Unrented's Existing UI Structure

1. **Hero (`Hero.jsx`)**: Blunt anti-subscription headline (`DROP THE MONTHLY RENT.`) + `[ TOOLS YOU OWN, NOT RENT. ]` + `BROWSE FREE TOOLS`.
2. **Featured Tools (`FeaturedWork.jsx`)**: 5-card bento grid where each card shows `REPLACES $X/MO [SAAS]` + `[Tool] replaces [Paid App]` + category & price/year pills.
3. **Ownership Showcase (`ServicesSection.jsx`)**: 4-tab switcher (`Free Open-Source`, `Done-For-You Setup`, `Drop a Paid App`, `Custom Builds`).
4. **Switch Path (`StudioMethod.jsx`)**: 5-step horizontal carousel (`1. Spot the rent` → `5. Own it forever`).
5. **Replacement Table (`RecognitionSection.jsx`)**: 4-column interactive hover-preview table (`TOOL`, `REPLACES`, `CATEGORY`, `PRICE`).
6. **Work Archive (`/unrented/work`)**: Category + AI-mode filter pills, search input, approval `%`, and monthly savings per tool.
7. **Tool Detail (`/unrented/work/:slug`)**: Full `Compared with` savings breakdown, interactive upvote toggle, deliverables, and next-tool navigation.
8. **Contact / Submit (`/unrented/contact`)**: Dual-mode form supporting **Drop a Paid App** inquiries and **Submit a GitHub Repo** proposals.

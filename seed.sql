-- Import once after schema.sql.
SET NAMES utf8mb4;
INSERT IGNORE INTO tools(slug,payload) VALUES ('quoly-docs-knowledge', '{
  "slug": "quoly-docs-knowledge",
  "title": "QuolyDocs replaces Notion",
  "client": "REPLACES PER-USER WIKIS",
  "replacesApp": "Notion / GitBook",
  "replacesPriceMo": 18,
  "approvalPct": 0,
  "installs7d": 0,
  "upvotes": 0,
  "aiMode": "AI: BYO key / llms.txt",
  "aiFilter": "api",
  "platform": "Web / Git",
  "githubUrl": "https://github.com/quolytech-git/quoly-docs",
  "category": "DOCS, LLMS.TXT",
  "year": "2025",
  "layout": "full",
  "image": "https://framerusercontent.com/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png?width=1200&height=800",
  "summary": "Plain-text, Git-backed team wiki and public docs engine that ships sitemap.xml and llms.txt out of the box.",
  "deliverables": [
    "MIT License",
    "MDX Engine",
    "Sitemap Pipeline",
    "llms.txt Export"
  ],
  "challenge": "Wiki tools trap company knowledge in proprietary formats and charge for every new employee who opens a doc.",
  "outcome": "Fast markdown docs you own in Git forever, with instant prerendering and AI-ready llms.txt built in.",
  "setupSteps": [
    {
      "title": "Scaffold a QuolyDocs repo",
      "command": "npx create-quolydocs@latest my-docs && cd my-docs"
    },
    {
      "title": "Preview locally with live reload",
      "command": "npm run dev"
    },
    {
      "title": "Build static HTML + sitemap.xml + llms.txt",
      "command": "npm run build"
    }
  ],
  "envVars": [
    {
      "key": "SITE_URL",
      "example": "https://docs.yourdomain.com",
      "note": "Used for canonical sitemap.xml & llms.txt"
    }
  ]
}');
INSERT IGNORE INTO tools(slug,payload) VALUES ('quoly-flow-automations', '{
  "slug": "quoly-flow-automations",
  "title": "Flow replaces Zapier",
  "client": "REPLACES PER-TASK BILLING",
  "replacesApp": "Zapier / Make",
  "replacesPriceMo": 69,
  "approvalPct": 0,
  "installs7d": 0,
  "upvotes": 0,
  "aiMode": "AI: local or BYO key",
  "aiFilter": "local",
  "platform": "Docker / Node",
  "githubUrl": "https://github.com/quolytech-git/quoly-flow",
  "category": "AUTOMATION, API",
  "year": "2025",
  "layout": "wide-right",
  "image": "https://framerusercontent.com/images/D72AieMUE2d0OQ15rl4YleGb9E.jpg?width=1600&height=1205",
  "summary": "Self-hosted workflow runner that connects your apps, cron jobs, and webhooks without charging per task.",
  "deliverables": [
    "MIT License",
    "Cron & Webhooks",
    "Retry Queue",
    "TypeScript SDK"
  ],
  "challenge": "Automation platforms punish you for growing—every extra webhook or sync spikes your monthly bill.",
  "outcome": "Run millions of background jobs on your own box with full execution logs, retries, and zero task limits.",
  "setupSteps": [
    {
      "title": "Clone Flow Runner",
      "command": "git clone https://github.com/quolytech-git/quoly-flow.git && cd quoly-flow"
    },
    {
      "title": "Start Redis queue + Worker",
      "command": "docker compose up -d"
    },
    {
      "title": "Deploy your first TypeScript workflow",
      "command": "npx quoly-flow deploy ./workflows/crm-sync.ts"
    }
  ],
  "envVars": [
    {
      "key": "REDIS_URL",
      "example": "redis://redis:6379",
      "note": "Job queue & retry backoff store"
    },
    {
      "key": "WORKER_CONCURRENCY",
      "example": "16",
      "note": "Parallel jobs per container"
    }
  ]
}');
INSERT IGNORE INTO tools(slug,payload) VALUES ('quoly-pulse-analytics', '{
  "slug": "quoly-pulse-analytics",
  "title": "Pulse replaces Mixpanel & GA",
  "client": "REPLACES BLOATED ANALYTICS",
  "replacesApp": "Mixpanel / GA",
  "replacesPriceMo": 89,
  "approvalPct": 0,
  "installs7d": 0,
  "upvotes": 0,
  "aiMode": "No AI needed",
  "aiFilter": "none",
  "platform": "Web / Docker",
  "githubUrl": "https://github.com/quolytech-git/quoly-pulse",
  "category": "ANALYTICS, PRIVACY",
  "year": "2025",
  "layout": "narrow-left",
  "image": "https://framerusercontent.com/images/rL8ynNHB8Gky168aERB2dw6vDw.png?width=904&height=1200",
  "summary": "Sub-2KB cookie-free analytics that tracks real funnels and keeps your visitor data out of third-party ad networks.",
  "deliverables": [
    "MIT License",
    "Sub-2KB Script",
    "Funnel API",
    "GDPR Ready"
  ],
  "challenge": "Analytics tools slow down your site and meter your own traffic back to you every month.",
  "outcome": "Instant page-speed-friendly telemetry stored in your own database with one-click JSON and CSV export.",
  "setupSteps": [
    {
      "title": "Pull and run the Pulse container",
      "command": "docker run -d -p 8080:8080 -v pulse_data:/data ghcr.io/quolytech/pulse:latest"
    },
    {
      "title": "Create your site token",
      "command": "docker exec pulse ./pulse-cli create-site yourdomain.com"
    },
    {
      "title": "Drop the 1.8KB snippet into index.html",
      "command": "<script defer data-domain=\\"yourdomain.com\\" src=\\"https://pulse.yourdomain.com/p.js\\"></script>"
    }
  ],
  "envVars": [
    {
      "key": "PULSE_DATA_DIR",
      "example": "/data",
      "note": "Persistent volume for time-series events"
    },
    {
      "key": "HASH_SALT",
      "example": "auto-rotated-daily",
      "note": "Cookie-free daily visitor salt"
    }
  ]
}');
INSERT IGNORE INTO tools(slug,payload) VALUES ('quoly-forms-builder', '{
  "slug": "quoly-forms-builder",
  "title": "QuolyForms replaces Typeform",
  "client": "REPLACES $59/MO FORM BUILDERS",
  "replacesApp": "Typeform",
  "replacesPriceMo": 59,
  "approvalPct": 0,
  "installs7d": 0,
  "upvotes": 0,
  "aiMode": "No AI needed",
  "aiFilter": "none",
  "platform": "Web / React / Docker",
  "githubUrl": "https://github.com/quolytech-git/quoly-forms",
  "category": "FORMS, AUTOMATION",
  "year": "2026",
  "layout": "narrow-right",
  "image": "https://framerusercontent.com/images/9f01floGXlUaoAMH13xgrx94Zk.png?width=810&height=1200",
  "summary": "Fast, privacy-first forms with conditional logic and webhook routing—without monthly submission caps.",
  "deliverables": [
    "MIT License",
    "Schema Builder",
    "Webhook Router",
    "Spam Shield"
  ],
  "challenge": "Form SaaS apps lock conditional logic, custom domains, and webhook triggers behind expensive monthly plans.",
  "outcome": "Unlimited forms, unlimited responses, and clean React embeds running on infrastructure you control.",
  "setupSteps": [
    {
      "title": "Clone QuolyForms",
      "command": "git clone https://github.com/quolytech-git/quoly-forms.git && cd quoly-forms"
    },
    {
      "title": "Install dependencies",
      "command": "npm install"
    },
    {
      "title": "Start with SQLite or Postgres",
      "command": "cp .env.example .env && docker compose up -d"
    },
    {
      "title": "Embed in your React or HTML site",
      "command": "<script src=\\"https://forms.yourdomain.com/embed.js\\" defer></script>"
    }
  ],
  "envVars": [
    {
      "key": "STORAGE_DRIVER",
      "example": "sqlite | postgres",
      "note": "Zero-config SQLite or Postgres"
    },
    {
      "key": "WEBHOOK_SECRET",
      "example": "whsec_...",
      "note": "HMAC signature for outgoing webhooks"
    }
  ]
}');
INSERT IGNORE INTO tools(slug,payload) VALUES ('quoly-crm-open-source', '{
  "slug": "quoly-crm-open-source",
  "title": "QuolyCRM replaces HubSpot & Salesforce",
  "client": "REPLACES $150/SEAT CRM RENTALS",
  "replacesApp": "HubSpot / Salesforce",
  "replacesPriceMo": 150,
  "approvalPct": 0,
  "installs7d": 0,
  "upvotes": 0,
  "aiMode": "AI: local or BYO key",
  "aiFilter": "local",
  "platform": "Docker / Web",
  "githubUrl": "https://github.com/quolytech-git/quoly-crm",
  "category": "CRM, SELF-HOSTED",
  "year": "2026",
  "layout": "wide-left",
  "image": "/unrented/images/unrented-crm.jpg",
  "summary": "Free, open-source CRM you host on your own server. Full pipeline, contacts, and webhooks without paying per-seat rent.",
  "deliverables": [
    "MIT License",
    "Docker Compose",
    "REST & Webhooks",
    "CSV Importer"
  ],
  "challenge": "CRM vendors hook you on a free tier, then charge thousands a month the moment your team grows or needs basic exports.",
  "outcome": "Tools you own, not rent. Clone it once, connect your Postgres database, and add unlimited teammates for $0.",
  "setupSteps": [
    {
      "title": "Clone the repository",
      "command": "git clone https://github.com/quolytech-git/quoly-crm.git && cd quoly-crm"
    },
    {
      "title": "Configure environment variables",
      "command": "cp .env.example .env && openssl rand -hex 32"
    },
    {
      "title": "Boot Postgres + QuolyCRM with Docker",
      "command": "docker compose up -d --build"
    },
    {
      "title": "Run initial migrations & open dashboard",
      "command": "docker compose exec app npm run db:migrate && open http://localhost:3000"
    }
  ],
  "envVars": [
    {
      "key": "DATABASE_URL",
      "example": "postgresql://postgres:pass@db:5432/quolycrm",
      "note": "Your own Postgres connection"
    },
    {
      "key": "APP_SECRET",
      "example": "64-char-random-hex",
      "note": "Session & webhook signing key"
    },
    {
      "key": "PORT",
      "example": "3000",
      "note": "HTTP port behind your reverse proxy"
    }
  ]
}');

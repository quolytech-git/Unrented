export const PROJECTS = [
  {
    slug: 'quoly-crm-open-source',
    title: 'QuolyCRM replaces HubSpot & Salesforce',
    client: 'REPLACES $150/SEAT CRM RENTALS',
    replacesApp: 'HubSpot / Salesforce',
    replacesPriceMo: 150,
    approvalPct: 94,
    installs7d: 1420,
    upvotes: 84,
    aiMode: 'AI: local or BYO key',
    aiFilter: 'local',
    platform: 'Docker / Web',
    githubUrl: 'https://github.com/quolytech-git/quoly-crm',
    category: 'CRM, SELF-HOSTED',
    year: '2026',
    layout: 'wide-left',
    image:
      'https://framerusercontent.com/images/YzHMRPeTPF888EdRDBsmrm5WfI.png?width=600&height=1200',
    summary:
      'Free, open-source CRM you host on your own server. Full pipeline, contacts, and webhooks without paying per-seat rent.',
    deliverables: ['MIT License', 'Docker Compose', 'REST & Webhooks', 'CSV Importer'],
    challenge:
      'CRM vendors hook you on a free tier, then charge thousands a month the moment your team grows or needs basic exports.',
    outcome:
      'Tools you own, not rent. Clone it once, connect your Postgres database, and add unlimited teammates for $0.',
  },
  {
    slug: 'quoly-forms-builder',
    title: 'QuolyForms replaces Typeform',
    client: 'REPLACES $59/MO FORM BUILDERS',
    replacesApp: 'Typeform',
    replacesPriceMo: 59,
    approvalPct: 91,
    installs7d: 980,
    upvotes: 62,
    aiMode: 'No AI needed',
    aiFilter: 'none',
    platform: 'Web / React / Docker',
    githubUrl: 'https://github.com/quolytech-git/quoly-forms',
    category: 'FORMS, AUTOMATION',
    year: '2026',
    layout: 'narrow-right',
    image:
      'https://framerusercontent.com/images/9f01floGXlUaoAMH13xgrx94Zk.png?width=810&height=1200',
    summary:
      'Fast, privacy-first forms with conditional logic and webhook routing—without monthly submission caps.',
    deliverables: ['MIT License', 'Schema Builder', 'Webhook Router', 'Spam Shield'],
    challenge:
      'Form SaaS apps lock conditional logic, custom domains, and webhook triggers behind expensive monthly plans.',
    outcome:
      'Unlimited forms, unlimited responses, and clean React embeds running on infrastructure you control.',
  },
  {
    slug: 'quoly-pulse-analytics',
    title: 'Pulse replaces Mixpanel & GA',
    client: 'REPLACES BLOATED ANALYTICS',
    replacesApp: 'Mixpanel / GA',
    replacesPriceMo: 89,
    approvalPct: 96,
    installs7d: 2150,
    upvotes: 119,
    aiMode: 'No AI needed',
    aiFilter: 'none',
    platform: 'Web / Docker',
    githubUrl: 'https://github.com/quolytech-git/quoly-pulse',
    category: 'ANALYTICS, PRIVACY',
    year: '2025',
    layout: 'narrow-left',
    image:
      'https://framerusercontent.com/images/rL8ynNHB8Gky168aERB2dw6vDw.png?width=904&height=1200',
    summary:
      'Sub-2KB cookie-free analytics that tracks real funnels and keeps your visitor data out of third-party ad networks.',
    deliverables: ['MIT License', 'Sub-2KB Script', 'Funnel API', 'GDPR Ready'],
    challenge:
      'Analytics tools slow down your site and meter your own traffic back to you every month.',
    outcome:
      'Instant page-speed-friendly telemetry stored in your own database with one-click JSON and CSV export.',
  },
  {
    slug: 'quoly-flow-automations',
    title: 'Flow replaces Zapier',
    client: 'REPLACES PER-TASK BILLING',
    replacesApp: 'Zapier / Make',
    replacesPriceMo: 69,
    approvalPct: 89,
    installs7d: 760,
    upvotes: 53,
    aiMode: 'AI: local or BYO key',
    aiFilter: 'local',
    platform: 'Docker / Node',
    githubUrl: 'https://github.com/quolytech-git/quoly-flow',
    category: 'AUTOMATION, API',
    year: '2025',
    layout: 'wide-right',
    image:
      'https://framerusercontent.com/images/D72AieMUE2d0OQ15rl4YleGb9E.jpg?width=1600&height=1205',
    summary:
      'Self-hosted workflow runner that connects your apps, cron jobs, and webhooks without charging per task.',
    deliverables: ['MIT License', 'Cron & Webhooks', 'Retry Queue', 'TypeScript SDK'],
    challenge:
      'Automation platforms punish you for growing—every extra webhook or sync spikes your monthly bill.',
    outcome:
      'Run millions of background jobs on your own box with full execution logs, retries, and zero task limits.',
  },
  {
    slug: 'quoly-docs-knowledge',
    title: 'QuolyDocs replaces Notion',
    client: 'REPLACES PER-USER WIKIS',
    replacesApp: 'Notion / GitBook',
    replacesPriceMo: 18,
    approvalPct: 93,
    installs7d: 1140,
    upvotes: 71,
    aiMode: 'AI: BYO key / llms.txt',
    aiFilter: 'api',
    platform: 'Web / Git',
    githubUrl: 'https://github.com/quolytech-git/quoly-docs',
    category: 'DOCS, LLMS.TXT',
    year: '2025',
    layout: 'full',
    image:
      'https://framerusercontent.com/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png?width=1200&height=800',
    summary:
      'Plain-text, Git-backed team wiki and public docs engine that ships sitemap.xml and llms.txt out of the box.',
    deliverables: ['MIT License', 'MDX Engine', 'Sitemap Pipeline', 'llms.txt Export'],
    challenge:
      'Wiki tools trap company knowledge in proprietary formats and charge for every new employee who opens a doc.',
    outcome:
      'Fast markdown docs you own in Git forever, with instant prerendering and AI-ready llms.txt built in.',
  },
]

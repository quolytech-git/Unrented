# Deploy and run Unrented

| Part | Repository | Address |
|---|---|---|
| Public site | [Unrented](https://github.com/quolytech-git/Unrented) | https://unrented.quolytech.com |
| CMS | [Unrented-cms](https://github.com/quolytech-git/Unrented-cms) | https://unrented-cms.quolytech.com |
| API | [Unrented-api](https://github.com/quolytech-git/Unrented-api) | https://unrented-api.quolytech.com |
| Database | [Unrented-db](https://github.com/quolytech-git/Unrented-db) | MariaDB on Hostinger |

The site and the CMS are separate apps with separate accounts. Both use the API, and only the API connects to the database.

## First deployment

1. **Database.** Create a MariaDB database and user in hPanel. In phpMyAdmin import `schema.sql`, then `seed.sql` once.
2. **API.** Follow the [API guide](https://github.com/quolytech-git/Unrented-api#readme). It holds the only file with database credentials.
3. **Site.** Connect this repository to `unrented.quolytech.com` as a Vite app. Build with `npm run build`, output `dist`.
4. **CMS.** Connect Unrented-cms to `unrented-cms.quolytech.com` the same way, then create the first account.
5. **Check.** The tools appear at `/work`. A tool created in the CMS appears on the site.

Hostinger rebuilds each app when its `main` branch changes. Deploy API changes first. Back up the database before applying a migration.

## Local development

Start the API on port 18487 as described in its guide. Run `npm run dev` here for http://127.0.0.1:15487 and in Unrented-cms for http://127.0.0.1:15488. Vite proxies API calls in development.

Set `VITE_API_URL` at build time to use another API address.

## Operations

- Read private requests with `SELECT * FROM inbox ORDER BY id DESC;`. Newsletter preferences are in `subscribers`. Restrict access to these tables and set a retention policy. Email delivery requires a separate provider.
- Install counts and approval values are entered in the CMS. Update `builders.weeklyUsers` and `builders.payout` from your own records.
- A 503 from the API usually means the configuration file or database tables are missing.
- Reimporting the seed can restore deleted tools. Reset defaults in the CMS deletes the shared catalog and its votes.

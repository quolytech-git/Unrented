# Deploy Unrented on Hostinger

The build targets https://quolytech.com/unrented/ on PHP 8.2+ with PDO MySQL, sessions, cURL, MariaDB and Apache-compatible rewrites. The build machine needs Node 22 and npm. The host runs PHP.

## Repository layout

Keep the four checkouts side by side. The private repositories require GitHub access. Run these commands in the parent directory for a fresh setup.

```sh
git clone https://github.com/quolytech-git/Unrented.git
git clone https://github.com/quolytech-git/Unrented-api.git
git clone https://github.com/quolytech-git/Unrented-db.git
git clone https://github.com/quolytech-git/Unrented-cms.git
```

Run frontend commands in Unrented. The Hostinger build reads the PHP allowlist from ../Unrented-api/public. Set UNRENTED_API_DIR to the API repository root to use a different checkout path. All SQL imports below come from Unrented-db. Run PHP and API tests from Unrented-api.

## First deployment

1. Enable HTTPS. Create a MariaDB database and a dedicated database user in hPanel. Back up existing data before any import. Use a new database for this release. In phpMyAdmin select it, import `schema.sql`, then import `seed.sql` once for the five starter tools. Review starter repository links, commands, descriptions and prices before launch. The initial install counts, votes and approval values are zero.
2. Place `unrented.local.php` one directory **above** `public_html`, beside that folder. Restrict its permissions to the hosting account. If necessary set the server environment variable `UNRENTED_CONFIG` to an absolute private file path. Replace the placeholders locally.

```php
<?php
return [
    'dsn' => 'mysql:host=localhost;dbname=DATABASE_NAME;charset=utf8mb4',
    'user' => 'DATABASE_USER',
    'password' => 'DATABASE_PASSWORD',
];
```

3. Run `npm ci` and `npm run build:hostinger` on the build machine. Upload the **contents** of `dist/`, including `.htaccess`, to `public_html/unrented/`. Keep the repository, SQL files, and private configuration outside the web root. Exclude this directory from parent CMS rewrites. Disable caching for api.php and purge cached static feeds. Confirm PHP execution and use HTTPS throughout.
   Then run `npm ci` and `npm run build` in Unrented-cms and upload the **contents** of its `dist/`, including `.htaccess`, to `public_html/unrented/admin/`. Keep that folder when uploading later releases of the public site.
4. Sign up at `/unrented/signup`. In phpMyAdmin identify **your own newly created account** by ID and handle. Email addresses entered at signup are unverified. Confirm you control the account before granting access. Run the following with the actual numeric ID.

```sql
SELECT id, handle, email, created_at FROM users ORDER BY id DESC;
UPDATE users SET admin=1 WHERE id=YOUR_NUMERIC_ID;
```

5. Open `/unrented/admin/`. Check the editor by creating a temporary tool, opening its URL in a private window, then deleting that tool. Check direct navigation to `/unrented/work`, `/unrented/sitemap.xml` and `/unrented/llms.txt`. Sign out from the CMS sidebar. Confirm a private window sees the sign-in form at the admin URL.
6. For later frontend or PHP releases, back up the database, deploy the updated build and apply any new migrations. Reimporting the seed can resurrect deleted tools. Reset defaults deletes the shared catalog and its votes. Existing browser-only records require manual review and migration.

## Google sign-in

For an existing MariaDB installation import `google-migration.sql` once. Fresh installations include the column in `schema.sql`. Enable PHP cURL, mbstring and PDO MySQL.

1. In [Google Auth Platform](https://console.cloud.google.com/auth/clients) configure branding, audience and test users as needed. Create a Web application OAuth client. The app requests openid, email and profile.
2. Register the exact authorized redirect URI for each environment. Use the same hostname to open the site and to receive the callback so the session cookie is available.

   - Local development — `http://127.0.0.1:15487/unrented/api.php?action=google`
   - Production — `https://quolytech.com/unrented/api.php?action=google`

3. Add this entry to the private PHP config array described above. For local tests use the local URI instead. Keep the secret outside the site, repository and Vite environment.

```php
'google' => [
    'client_id' => 'YOUR_GOOGLE_CLIENT_ID',
    'client_secret' => 'YOUR_GOOGLE_CLIENT_SECRET',
    'redirect_uri' => 'https://quolytech.com/unrented/api.php?action=google',
],
```

4. Start Vite locally with `npm run dev -- --host 127.0.0.1 --port 15487 --strictPort`. Run `php google-test.php` with UNRENTED_CONFIG pointing to the disposable database to exercise simulated responses. For a live check, sign in with a Google test account, sign out, then sign in again and check that the user ID is unchanged. Existing accounts with the same email must use their original login method. Google sign-in never assigns admin privileges.

## Optional GitHub login

Register a GitHub OAuth app with the callback below. Add this entry to the private PHP array. The callback must match the registration exactly. The app requests a verified primary email. Existing accounts with a matching email or handle are never linked automatically.

```php
'github' => [
    'client_id' => 'CLIENT_ID',
    'client_secret' => 'CLIENT_SECRET',
    'redirect_uri' => 'https://quolytech.com/unrented/api.php?action=github',
],
```

## Operations

- The dashboard reads catalog, moderation and activity data on load, after mutations and every minute in visible tabs. Review repository ownership, licenses, and setup commands before approving submissions. The submitted handle is a claim. Verify it independently.
- Read private requests in phpMyAdmin using `SELECT * FROM inbox ORDER BY id DESC;`. Newsletter preferences are in `subscribers`. Restrict access to these tables and set a retention policy. Email delivery and bulk mailing require a separate provider.
- The editor supplies seven-day install counts and approval percentages. The homepage estimate multiplies each count by the monthly replacement price. Upvotes are account-based. Update `builders.weeklyUsers` and `builders.payout` from your own records. No external usage telemetry, AI gateway, payment processing, billing portal or automatic payouts are included.
- A 503 from the API usually indicates missing configuration or database tables. Check private PHP logs and the database host, credentials and grants. Unconfigured OAuth providers return to the sign-in form with an explanation.

## Local verification

Create a disposable database, import both SQL files, and configure the private PHP file for that database. In PowerShell, with PHP on PATH, run the following in the Unrented-api directory.

```powershell
$env:UNRENTED_CONFIG = (Resolve-Path .\unrented.local.php).Path
php -S 127.0.0.1:18487 -t public
```

In another terminal run `node smoke.mjs` from Unrented-api. In Unrented run `npm run dev -- --host 127.0.0.1 --port 15487 --strictPort`. Visit the Vite URL under `/unrented/`. For the CMS run `npm run dev` in Unrented-cms and open `http://127.0.0.1:15488/unrented/admin/`. The smoke checks write test accounts and messages and are subject to rate limits. Vite proxies api.php to the local PHP process. Vite preview alone cannot execute PHP.

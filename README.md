# Mango Marketing — mangomkt.com

Modern rebuild of the Mango Marketing site as an installable PWA.

**Services:** websites, SEO optimization, ADA compliance, email marketing.
**Free tools (23):** all run in the browser and nothing is uploaded.

- **SEO:** snippet preview, meta tag / Open Graph generator, robots.txt + sitemap generator, schema (JSON-LD) generator, word counter + keyword density, redirect generator
- **ADA:** color contrast checker, alt text checker, heading structure checker, accessibility statement generator, color blindness simulator
- **Email:** subject line tester, signature builder, spam word checker, SPF / DKIM / DMARC generator
- **Web & social:** QR generator, UTM builder, image compressor, favicon generator, page speed budget, social image sizes, accessible palette generator, character + hashtag counter

**Stack:** Vue 3 · Vue Router · Tailwind CSS v4 · Vite · vite-plugin-pwa · qrcode

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # preview the production build (PWA features work here)
```

## Brand colors (from the logo)

| Token          | Hex       |
| -------------- | --------- |
| `mango-red`    | `#D03F28` |
| `mango-yellow` | `#FDBC38` |
| `mango-navy`   | `#2C5071` |
| `mango-sky`    | `#C9DAE6` |
| `mango-ink`    | `#0B1620` |
| `mango-steel`  | `#12202C` |
| `mango-concrete` | `#EEF1F4` |

Type: Archivo (headings) and IBM Plex Sans (body). Corners are square on purpose: the radius tokens are overridden in `src/style.css`.

Defined in `src/style.css` under `@theme` and usable as Tailwind classes (`bg-mango-red`, `text-mango-navy`, ...).

## Structure

```
public/              logo, favicon, PWA icons
src/
  data/site.js       services and brand swatches (edit copy here)
  data/tools.js      tool registry: drives routes, Tools page and Home
  data/spamWords.js  shared spam-trigger list
  utils/color.js     WCAG contrast and color helpers
  utils/motion.js    page wipe state; utils/reveal.js is the v-reveal scroll animation
  motion.css         all animation CSS (respects prefers-reduced-motion)
  components/        header, footer, install prompt, ToolShell, CodeBlock
  views/             Home, Services, Tools, Contact
  views/tools/       one file per tool (lazy-loaded)
  router/            routes + page titles
```

## Deploying (GitHub Actions to Cloudways)

Every push to `main` builds the site and uploads `dist/` to the server over SFTP (`.github/workflows/deploy.yml`). If the build fails, nothing is uploaded and the live site stays as it was.

**One-time setup:** in the repo go to Settings > Secrets and variables > Actions and add these **secrets**:

| Secret | Value |
| --- | --- |
| `SFTP_HOST` | server IP or hostname from Cloudways (Application > Access Details) |
| `SFTP_USER` | the application username |
| `SFTP_PASSWORD` | its password |

Optional **variables** (same page, Variables tab): `SFTP_PORT` (default `22`) and `SFTP_REMOTE_PATH` (default `public_html`, relative to the folder you land in after login).

Never put credentials in the repo: it is public.

**Run it by hand:** Actions tab > Deploy to Cloudways > Run workflow. Tick "clean" to also remove server files that are not in the build (it skips `.well-known/`). Leave it off the first time.

**Notes**
- `public/.htaccess` makes direct links such as `/tools/qr` work on Apache. Cloudways' Nginx and Varnish layers may cache pages, so purge Varnish from the Cloudways panel if a deploy does not show up.
- Cloudways offers SFTP, not plain FTP, so the workflow uses SFTP.
- Commit a `package-lock.json` (run `npm install` once locally) and switch the workflow's install step to `npm ci` for repeatable builds.

## Contact form (Mailjet)

The form posts to `public/api/contact.php`, which validates the message and sends it with the Mailjet API. Your keys never reach the browser or the repo.

**Add four more repository secrets** (Settings > Secrets and variables > Actions):

| Secret | Value |
| --- | --- |
| `MAILJET_API_KEY` | API key from Mailjet (Account settings > REST API > API Key Management) |
| `MAILJET_API_SECRET` | the matching secret key |
| `MAIL_TO` | where enquiries go. Several addresses can be separated by commas |
| `MAIL_FROM` | the sender address, which **must be verified in Mailjet** (Senders & domains) |

Each deploy writes them into `api/config.php` on the server (`scripts/write-api-config.mjs`). That file is git-ignored, blocked from the web by `api/.htaccess`, and returns nothing if requested. If a secret is missing, the deploy still succeeds with a warning and the form tells visitors it is not set up yet.

**Mailjet setup**
1. Verify `MAIL_FROM` in Mailjet. For best delivery, authenticate the whole domain: add the SPF and DKIM records Mailjet shows you at your DNS host (the site's SPF / DKIM / DMARC tool on the Free tools page helps format them).
2. Add the secrets above, then re-run the deploy (Actions > Deploy to Cloudways > Run workflow).
3. Send a test from the Contact page. The email arrives with the visitor's address as Reply-To.

**Protection built in:** hidden honeypot field, minimum time on page, same-site check, 5 messages per visitor per hour (60 per hour overall), input limits, and escaped HTML. Errors from Mailjet are written to the server's PHP error log (Cloudways: Application > Monitoring > Logs) and never shown to visitors.

**Local development:** `npm run dev` does not run PHP, so the form shows an error locally. Test it on the server, or serve the built `dist/` with PHP (`php -S localhost:8000 -t dist`, with `dist/api/config.php` created by `node scripts/write-api-config.mjs` and the four values in your environment).

## Adding a tool

1. Create `src/views/tools/MyTool.vue` wrapped in `<ToolShell title="..." intro="...">`.
2. Add an entry to `defs` in `src/data/tools.js` (slug, title, text, category, `load`). The route, Tools page listing and search pick it up automatically. Set `featured: true` to show it on Home.

## Ideas for next tools

Alt text / heading checks by URL (needs a small server function), UTM history, email preview across clients, QR codes with a logo, A/B test sample-size calculator, link-in-bio page builder, privacy policy / terms generator.

## TODO

- Contact form: add the four Mailjet secrets (see "Contact form") and verify the sender in Mailjet
- Add a portfolio / case-studies page once you have projects to show
- Per-page SEO meta (e.g. `@unhead/vue`); `robots.txt` and `sitemap.xml` are in `public/` (regenerate the sitemap when adding tools)
- Deploy: done via GitHub Actions to Cloudways (see "Deploying"); add the three secrets first

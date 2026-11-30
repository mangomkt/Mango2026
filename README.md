# Mango Marketing — mangomkt.com

Modern rebuild of the Mango Marketing site as an installable PWA.

**Services:** websites, SEO optimization, ADA compliance, email marketing.
**Free tools:** color contrast (WCAG) checker, QR code generator, UTM link builder, Google snippet preview. All run in the browser; nothing is uploaded.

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

Defined in `src/style.css` under `@theme` and usable as Tailwind classes (`bg-mango-red`, `text-mango-navy`, ...).

## Structure

```
public/              logo, favicon, PWA icons
src/
  data/site.js       services, tools list, brand swatches (edit copy here)
  utils/color.js     WCAG contrast helpers
  components/        header, footer, install prompt, ToolShell
  views/             Home, Services, Tools, Contact
  views/tools/       one file per tool (lazy-loaded)
  router/            routes + page titles
```

## Adding a tool

1. Create `src/views/tools/MyTool.vue` wrapped in `<ToolShell title="..." intro="...">`.
2. Add a route in `src/router/index.js`.
3. Add an entry to `tools` in `src/data/site.js` so it appears on the home and Tools pages.

## Ideas for next tools

Email subject-line tester, robots.txt / sitemap generator, meta tag and Open Graph generator, image compressor and resizer, email signature builder, UTM history, word and reading-level counter, favicon generator.

## TODO

- Set `ENDPOINT` in `src/views/Contact.vue` to a form backend (the form sends nothing until then)
- Add a portfolio / case-studies page once you have projects to show
- Per-page SEO meta (e.g. `@unhead/vue`), sitemap and `robots.txt`
- Deploy (Netlify, Vercel or Cloudflare Pages) with SPA fallback to `index.html`

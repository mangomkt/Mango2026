# Mango Marketing — mangomkt.com

Modern rebuild of the Mango site as an installable PWA.

**Stack:** Vue 3 · Vue Router · Tailwind CSS v4 · Vite · vite-plugin-pwa

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # preview the production build (PWA features work here)
```

## Brand colors (from the logo)

| Token         | Hex       |
| ------------- | --------- |
| `mango-red`   | `#D03F28` |
| `mango-yellow`| `#FDBC38` |
| `mango-navy`  | `#2C5071` |
| `mango-sky`   | `#C9DAE6` |

Defined in `src/style.css` under `@theme` and usable as Tailwind classes (`bg-mango-red`, `text-mango-navy`, ...).

## Structure

```
public/            logo, favicon, PWA icons
src/
  components/      header, footer, install prompt
  router/          routes
  views/           Home, Services, Work, Contact
  style.css        Tailwind + brand theme
vite.config.js     Vite + PWA manifest/service worker
```

## PWA

`vite-plugin-pwa` generates the manifest and a Workbox service worker that precaches the app shell, so the site is installable and works offline. Serve over HTTPS in production.

## TODO

- Replace placeholder copy in `src/views/*` with real content
- Add real portfolio items to `Work.vue`
- Set `ENDPOINT` in `Contact.vue` to a form backend
- Add per-page SEO/meta (e.g. `@unhead/vue`) and a sitemap
- Deploy (Netlify, Vercel or Cloudflare Pages; SPA fallback to `index.html`)

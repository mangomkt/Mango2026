# Build tracker

Each step is one commit, pushed to `main`. If work is interrupted, pick up at the first unchecked item.
New tools = view in `src/views/tools/` + an entry in `src/data/tools.js` (replace the `__NEXT_TOOL__` marker's neighbor, keep the marker).

- [x] Foundation: Vue 3 + Tailwind + PWA scaffold, brand colors, icons
- [x] Content: services page, home, contact form
- [x] Tools v1: contrast checker, QR generator, UTM builder, SERP preview
- [x] Step 1: tool registry (`src/data/tools.js`), grouped/searchable Tools page, shared `CodeBlock`
- [x] Step 2: SEO tools
  - [x] Meta tag and Open Graph generator
  - [x] robots.txt and sitemap.xml generator
  - [x] Schema markup (JSON-LD) generator
  - [x] Word counter and keyword density
  - [x] Redirect (.htaccess) generator
- [x] Step 3: ADA tools
  - [x] Alt text checker (paste HTML)
  - [x] Heading structure checker (paste HTML)
  - [x] Accessibility statement generator
  - [x] Color blindness simulator
- [x] Step 4: Email tools
  - [x] Subject line tester
  - [x] Email signature builder
  - [x] Spam word checker
  - [x] SPF / DKIM / DMARC generator
- [x] Step 5: Web and social tools
  - [x] Image compressor and resizer
  - [x] Favicon and app icon generator
  - [x] Page speed budget calculator
  - [x] Social image sizes
  - [x] Accessible palette generator
  - [x] Character and hashtag counter
- [x] Step 6: Final checks, README, robots.txt and sitemap.xml

## Later / needs a backend
- Contact form `ENDPOINT` (Formspree, Netlify Forms or own API)
- Alt text / heading checks by URL (needs a small server function to fetch pages)
- Portfolio / case studies page
- Deploy (Netlify, Vercel or Cloudflare Pages)

## Verification status
- Every `.vue` / `.js` file passes a syntax check and all internal links resolve to real routes.
- NOT yet verified: `npm install`, `npm run build`, or a visual run in a browser. Do this first on any machine with network access, then click through each tool.

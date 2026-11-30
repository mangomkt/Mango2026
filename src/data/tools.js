// Single source of truth for the tools: used by the router, Tools page and Home page.
// To add a tool: create the view in src/views/tools/, then add an entry below.

export const toolCategories = [
  { key: 'seo', title: 'SEO' },
  { key: 'ada', title: 'ADA & Accessibility' },
  { key: 'email', title: 'Email Marketing' },
  { key: 'web', title: 'Web & Social Marketing' }
]

const defs = [
  {
    slug: 'contrast',
    title: 'Color Contrast Checker',
    text: 'Check text and background colors against WCAG AA and AAA, with a one-click accessible fix.',
    category: 'ada',
    featured: true,
    load: () => import('../views/tools/ContrastChecker.vue')
  },
  {
    slug: 'qr',
    title: 'QR Code Generator',
    text: 'Make QR codes for links, text and Wi-Fi. Download as PNG or SVG, in your brand colors.',
    category: 'web',
    featured: true,
    load: () => import('../views/tools/QrGenerator.vue')
  },
  {
    slug: 'utm',
    title: 'UTM Link Builder',
    text: 'Tag campaign links so Google Analytics shows exactly which email, ad or post drove the visit.',
    category: 'web',
    load: () => import('../views/tools/UtmBuilder.vue')
  },
  {
    slug: 'serp',
    title: 'Google Snippet Preview',
    text: 'Write page titles and meta descriptions that fit, and see how they will look in search results.',
    category: 'seo',
    featured: true,
    load: () => import('../views/tools/SerpPreview.vue')
  },
  {
    slug: 'meta-tags',
    title: 'Meta Tag & Open Graph Generator',
    text: 'Generate the HTML for search results and for link previews on Facebook, LinkedIn and X.',
    category: 'seo',
    featured: true,
    load: () => import('../views/tools/MetaTagGenerator.vue')
  },
  {
    slug: 'robots-sitemap',
    title: 'Robots.txt & Sitemap Generator',
    text: 'Create the files search engines look for first, including rules for AI crawlers.',
    category: 'seo',
    load: () => import('../views/tools/RobotsSitemap.vue')
  },
  {
    slug: 'schema',
    title: 'Schema Markup Generator',
    text: 'JSON-LD for local business, FAQ, product, article and organization rich results.',
    category: 'seo',
    load: () => import('../views/tools/SchemaGenerator.vue')
  },
  {
    slug: 'word-counter',
    title: 'Word Counter & Keyword Density',
    text: 'Count words, check reading level and see your most-used keywords and phrases.',
    category: 'seo',
    load: () => import('../views/tools/WordCounter.vue')
  },
  {
    slug: 'redirects',
    title: 'Redirect Generator',
    text: 'Turn a list of old and new URLs into Apache, Nginx or Netlify redirect rules.',
    category: 'seo',
    load: () => import('../views/tools/RedirectGenerator.vue')
  },
  {
    slug: 'alt-text',
    title: 'Alt Text Checker',
    text: 'Paste your HTML and find images with missing or weak alt text.',
    category: 'ada',
    load: () => import('../views/tools/AltTextChecker.vue')
  },
  {
    slug: 'headings',
    title: 'Heading Structure Checker',
    text: 'See your page outline and catch missing H1s, skipped levels and empty headings.',
    category: 'ada',
    load: () => import('../views/tools/HeadingChecker.vue')
  },
  {
    slug: 'accessibility-statement',
    title: 'Accessibility Statement Generator',
    text: 'Create a clear accessibility statement page for your website.',
    category: 'ada',
    load: () => import('../views/tools/AccessibilityStatement.vue')
  },
  {
    slug: 'color-blindness',
    title: 'Color Blindness Simulator',
    text: 'See how an image looks with the common types of color vision deficiency.',
    category: 'ada',
    load: () => import('../views/tools/ColorBlindSimulator.vue')
  },
  {
    slug: 'subject-lines',
    title: 'Email Subject Line Tester',
    text: 'Score your subject line, spot spam triggers and preview it on phone and desktop.',
    category: 'email',
    featured: true,
    load: () => import('../views/tools/SubjectLineTester.vue')
  },
  {
    slug: 'email-signature',
    title: 'Email Signature Builder',
    text: 'Build a clean, professional signature that works in Gmail, Outlook and Apple Mail.',
    category: 'email',
    load: () => import('../views/tools/EmailSignature.vue')
  },
  {
    slug: 'spam-checker',
    title: 'Email Spam Word Checker',
    text: 'Flag words and habits that can send your email to the spam folder.',
    category: 'email',
    load: () => import('../views/tools/SpamWordChecker.vue')
  },
  {
    slug: 'email-auth',
    title: 'SPF, DKIM & DMARC Generator',
    text: 'Build the DNS records that help your email reach the inbox and stop spoofing.',
    category: 'email',
    load: () => import('../views/tools/EmailAuth.vue')
  },
  {
    slug: 'image-compressor',
    title: 'Image Compressor & Resizer',
    text: 'Shrink and resize images in your browser for faster pages. Nothing is uploaded.',
    category: 'web',
    featured: true,
    load: () => import('../views/tools/ImageCompressor.vue')
  },
  {
    slug: 'favicon',
    title: 'Favicon & App Icon Generator',
    text: 'One logo in, every favicon and app icon size out, with the code to add them.',
    category: 'web',
    load: () => import('../views/tools/FaviconGenerator.vue')
  },
  {
    slug: 'speed-budget',
    title: 'Page Speed Budget Calculator',
    text: 'Estimate load time from file sizes and see how much page weight you can afford.',
    category: 'web',
    load: () => import('../views/tools/SpeedBudget.vue')
  },
  {
    slug: 'social-sizes',
    title: 'Social Image Sizes',
    text: 'Current image sizes for each platform, plus a crop and resize tool.',
    category: 'web',
    load: () => import('../views/tools/SocialImageSizes.vue')
  },
  {
    slug: 'palette',
    title: 'Accessible Palette Generator',
    text: 'Build a shade scale and matching colors with WCAG ratings for every swatch.',
    category: 'web',
    load: () => import('../views/tools/PaletteGenerator.vue')
  },
  {
    slug: 'character-counter',
    title: 'Character & Hashtag Counter',
    text: 'Check text against limits for social posts, ads, titles and SMS.',
    category: 'web',
    load: () => import('../views/tools/CharacterCounter.vue')
  },
  // __NEXT_TOOL__
]

export const tools = defs.map((t) => ({
  ...t,
  to: `/tools/${t.slug}`,
  tag: toolCategories.find((c) => c.key === t.category)?.title || ''
}))

export const featuredTools = tools.filter((t) => t.featured)

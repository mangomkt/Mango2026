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
  }
  // __NEXT_TOOL__
]

export const tools = defs.map((t) => ({
  ...t,
  to: `/tools/${t.slug}`,
  tag: toolCategories.find((c) => c.key === t.category)?.title || ''
}))

export const featuredTools = tools.filter((t) => t.featured)

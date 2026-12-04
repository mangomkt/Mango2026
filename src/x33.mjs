
import { reactive, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const f = reactive({
  title: '',
  description: '',
  url: '',
  image: '',
  siteName: '',
  twitter: '',
  type: 'website',
  robots: 'index, follow',
  themeColor: '#D03F28',
  lang: 'en'
})

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const out = computed(() => {
  const L = ['<meta charset="UTF-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">']
  if (f.title) L.push(`<title>${esc(f.title)}</title>`)
  if (f.description) L.push(`<meta name="description" content="${esc(f.description)}">`)
  if (f.robots) L.push(`<meta name="robots" content="${esc(f.robots)}">`)
  if (f.url) L.push(`<link rel="canonical" href="${esc(f.url)}">`)
  if (f.themeColor) L.push(`<meta name="theme-color" content="${esc(f.themeColor)}">`)

  L.push('', '<!-- Open Graph (Facebook, LinkedIn, etc.) -->')
  L.push(`<meta property="og:type" content="${esc(f.type)}">`)
  if (f.title) L.push(`<meta property="og:title" content="${esc(f.title)}">`)
  if (f.description) L.push(`<meta property="og:description" content="${esc(f.description)}">`)
  if (f.url) L.push(`<meta property="og:url" content="${esc(f.url)}">`)
  if (f.image) L.push(`<meta property="og:image" content="${esc(f.image)}">`)
  if (f.siteName) L.push(`<meta property="og:site_name" content="${esc(f.siteName)}">`)

  L.push('', '<!-- X (Twitter) -->')
  L.push(`<meta name="twitter:card" content="${f.image ? 'summary_large_image' : 'summary'}">`)
  if (f.title) L.push(`<meta name="twitter:title" content="${esc(f.title)}">`)
  if (f.description) L.push(`<meta name="twitter:description" content="${esc(f.description)}">`)
  if (f.image) L.push(`<meta name="twitter:image" content="${esc(f.image)}">`)
  if (f.twitter) L.push(`<meta name="twitter:site" content="@${esc(f.twitter.replace(/^@/, ''))}">`)
  return L.join('\n')
})

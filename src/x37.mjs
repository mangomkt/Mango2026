
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const mode = ref('robots')
const base = ref('https://example.com')

// robots.txt
const disallow = ref('/admin/\n/cart/')
const allow = ref('')
const blockAi = ref(false)
const aiBots = ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'CCBot', 'Google-Extended', 'PerplexityBot', 'Bytespider']

// sitemap.xml
const paths = ref('/\n/services\n/contact')
const freq = ref('monthly')
const priority = ref('0.8')
const lastmod = ref(true)

const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean)
const root = computed(() => base.value.trim().replace(/\/+$/, ''))
const absolute = (p) => (/^https?:\/\//i.test(p) ? p : root.value + (p.startsWith('/') ? p : '/' + p))
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const robots = computed(() => {
  const L = ['User-agent: *']
  lines(disallow.value).forEach((p) => L.push(`Disallow: ${p}`))
  if (!lines(disallow.value).length) L.push('Disallow:')
  lines(allow.value).forEach((p) => L.push(`Allow: ${p}`))
  if (blockAi.value) {
    aiBots.forEach((b) => L.push('', `User-agent: ${b}`, 'Disallow: /'))
  }
  if (root.value) L.push('', `Sitemap: ${root.value}/sitemap.xml`)
  return L.join('\n')
})

const sitemap = computed(() => {
  const today = new Date().toISOString().slice(0, 10)
  const urls = lines(paths.value).map((p) => {
    const parts = [`    <loc>${xmlEsc(absolute(p))}</loc>`]
    if (lastmod.value) parts.push(`    <lastmod>${today}</lastmod>`)
    parts.push(`    <changefreq>${freq.value}</changefreq>`, `    <priority>${priority.value}</priority>`)
    return `  <url>\n${parts.join('\n')}\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`
})

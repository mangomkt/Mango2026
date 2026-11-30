<script setup>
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
</script>

<template>
  <ToolShell
    title="Robots.txt & Sitemap Generator"
    intro="Create the two files search engines look for first. Upload them to the root of your website."
  >
    <div class="mb-6 flex gap-2" role="tablist">
      <button
        v-for="m in [['robots', 'robots.txt'], ['sitemap', 'sitemap.xml']]"
        :key="m[0]"
        role="tab"
        :aria-selected="mode === m[0]"
        class="btn !py-2"
        :class="mode === m[0] ? 'btn-primary' : 'btn-ghost'"
        @click="mode = m[0]"
      >
        {{ m[1] }}
      </button>
    </div>

    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Website address
          <input v-model="base" class="field mt-1" placeholder="https://example.com" />
        </label>

        <template v-if="mode === 'robots'">
          <label class="lbl">Block these paths <span class="hint">(one per line)</span>
            <textarea v-model="disallow" rows="4" class="field mt-1 font-mono text-sm" />
          </label>
          <label class="lbl">Always allow these paths <span class="hint">(optional)</span>
            <textarea v-model="allow" rows="2" class="field mt-1 font-mono text-sm" />
          </label>
          <label class="flex items-start gap-2 text-sm">
            <input v-model="blockAi" type="checkbox" class="mt-1" />
            <span>Ask AI training crawlers not to use my content
              <span class="hint block">Adds rules for {{ aiBots.join(', ') }}. Only well-behaved bots follow robots.txt.</span>
            </span>
          </label>
        </template>

        <template v-else>
          <label class="lbl">Pages <span class="hint">(one path or full URL per line)</span>
            <textarea v-model="paths" rows="8" class="field mt-1 font-mono text-sm" />
          </label>
          <div class="grid grid-cols-2 gap-4">
            <label class="lbl">Change frequency
              <select v-model="freq" class="field mt-1">
                <option v-for="o in ['always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never']" :key="o">{{ o }}</option>
              </select>
            </label>
            <label class="lbl">Priority
              <select v-model="priority" class="field mt-1">
                <option v-for="o in ['1.0', '0.9', '0.8', '0.7', '0.5', '0.3']" :key="o">{{ o }}</option>
              </select>
            </label>
          </div>
          <label class="flex items-center gap-2 text-sm">
            <input v-model="lastmod" type="checkbox" /> Include today's date as last modified
          </label>
        </template>
      </div>

      <CodeBlock
        v-if="mode === 'robots'"
        :text="robots"
        label="robots.txt"
        filename="robots.txt"
      />
      <CodeBlock
        v-else
        :text="sitemap"
        label="sitemap.xml"
        filename="sitemap.xml"
        mime="application/xml"
      />
    </div>
  </ToolShell>
</template>

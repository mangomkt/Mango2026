<script setup>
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
</script>

<template>
  <ToolShell
    title="Meta Tag & Open Graph Generator"
    intro="Fill in your page details and copy the HTML for search results and for link previews on Facebook, LinkedIn and X."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Page title <span class="hint">(aim for under 60 characters)</span>
          <input v-model="f.title" class="field mt-1" />
        </label>
        <label class="lbl">Meta description <span class="hint">(under 155 characters)</span>
          <textarea v-model="f.description" rows="3" class="field mt-1" />
        </label>
        <label class="lbl">Page URL (canonical)
          <input v-model="f.url" class="field mt-1" placeholder="https://example.com/page" />
        </label>
        <label class="lbl">Share image URL <span class="hint">(1200 x 630 px works best)</span>
          <input v-model="f.image" class="field mt-1" placeholder="https://example.com/share.jpg" />
        </label>
        <div class="grid grid-cols-2 gap-4">
          <label class="lbl">Site name
            <input v-model="f.siteName" class="field mt-1" />
          </label>
          <label class="lbl">X / Twitter handle
            <input v-model="f.twitter" class="field mt-1" placeholder="@yourbrand" />
          </label>
          <label class="lbl">Content type
            <select v-model="f.type" class="field mt-1">
              <option>website</option>
              <option>article</option>
              <option>product</option>
              <option>profile</option>
            </select>
          </label>
          <label class="lbl">Search engines
            <select v-model="f.robots" class="field mt-1">
              <option>index, follow</option>
              <option>noindex, follow</option>
              <option>index, nofollow</option>
              <option>noindex, nofollow</option>
            </select>
          </label>
          <label class="lbl">Theme color
            <input v-model="f.themeColor" type="color" class="mt-1 h-12 w-full cursor-pointer rounded-xl border border-mango-sky bg-white p-1" />
          </label>
        </div>
      </div>
      <CodeBlock :text="out" label="Paste inside the head of your page" filename="meta-tags.html" mime="text/html" />
    </div>
  </ToolShell>
</template>

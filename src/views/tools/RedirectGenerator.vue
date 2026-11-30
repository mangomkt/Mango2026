<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const input = ref('/old-page /new-page\n/about-us https://example.com/about')
const code = ref('301')
const format = ref('apache')

const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const rules = computed(() =>
  input.value
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split(/\s+/))
    .filter((p) => p.length >= 2 && p[0].startsWith('/'))
    .map(([from, to]) => ({ from, to: /^(https?:)?\/\//i.test(to) || to.startsWith('/') ? to : '/' + to }))
)

const skipped = computed(() => {
  const total = input.value.split('\n').filter((l) => l.trim() && !l.trim().startsWith('#')).length
  return total - rules.value.length
})

const meta = {
  apache: { label: '.htaccess (Apache)', file: '.htaccess' },
  nginx: { label: 'Nginx', file: 'redirects.conf' },
  netlify: { label: 'Netlify / Cloudflare Pages (_redirects)', file: '_redirects' }
}

const out = computed(() => {
  const c = code.value
  return rules.value
    .map(({ from, to }) => {
      if (format.value === 'apache') return `RedirectMatch ${c} ^${reEsc(from)}/?$ ${to}`
      if (format.value === 'nginx') return `location = ${from} { return ${c} ${to}; }`
      return `${from} ${to} ${c}`
    })
    .join('\n')
})
</script>

<template>
  <ToolShell
    title="Redirect Generator"
    intro="Moving or redesigning a site? Redirect old URLs to new ones so you keep your search rankings and visitors do not hit dead links."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Redirects <span class="hint">(old path, a space, then the new path or full URL; one per line)</span>
          <textarea v-model="input" rows="10" class="field mt-1 font-mono text-sm" />
        </label>
        <p v-if="skipped" class="text-xs text-mango-red" role="status">
          {{ skipped }} line(s) skipped. The old path must start with / and each line needs a destination.
        </p>
        <div class="grid grid-cols-2 gap-4">
          <label class="lbl">Redirect type
            <select v-model="code" class="field mt-1">
              <option value="301">301 (permanent)</option>
              <option value="302">302 (temporary)</option>
            </select>
          </label>
          <label class="lbl">Format
            <select v-model="format" class="field mt-1">
              <option v-for="(m, k) in meta" :key="k" :value="k">{{ m.label }}</option>
            </select>
          </label>
        </div>
      </div>
      <div>
        <CodeBlock :text="out" :label="meta[format].file" :filename="meta[format].file" />
        <p class="mt-3 text-xs text-mango-ink/60">Use 301 for permanent moves so search engines transfer the old page's ranking.</p>
      </div>
    </div>
  </ToolShell>
</template>

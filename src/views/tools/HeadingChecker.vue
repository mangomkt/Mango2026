<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const html = ref(
  '<h1>Mango Marketing</h1>\n<h2>Services</h2>\n<h4>Websites</h4>\n<h2>Free tools</h2>\n<h1>Contact</h1>'
)

const headings = computed(() => {
  if (!html.value.trim()) return []
  const doc = new DOMParser().parseFromString(html.value, 'text/html')
  return [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')].map((el, i) => {
    const level = /^h[1-6]$/i.test(el.tagName)
      ? Number(el.tagName[1])
      : Math.min(6, Math.max(1, parseInt(el.getAttribute('aria-level'), 10) || 2))
    return { id: i, level, text: el.textContent.replace(/\s+/g, ' ').trim() }
  })
})

const issues = computed(() => {
  const h = headings.value
  const out = []
  if (!h.length) return out
  const h1s = h.filter((x) => x.level === 1)
  if (!h1s.length) out.push({ level: 'error', text: 'No H1 found. Every page should have one main heading.' })
  if (h1s.length > 1) out.push({ level: 'warn', text: `${h1s.length} H1 headings found. Most pages should have exactly one.` })
  if (h[0].level !== 1) out.push({ level: 'warn', text: `The first heading is an H${h[0].level}. Start with the H1.` })
  h.forEach((x, i) => {
    if (!x.text) out.push({ level: 'error', text: `Empty H${x.level} (heading #${i + 1}). Screen readers announce it with no text.` })
    if (i > 0 && x.level > h[i - 1].level + 1) {
      out.push({
        level: 'warn',
        text: `Skipped level: H${h[i - 1].level} is followed by H${x.level} ("${x.text.slice(0, 40)}"). Do not skip levels.`
      })
    }
  })
  return out
})
</script>

<template>
  <ToolShell
    title="Heading Structure Checker"
    intro="Headings are how screen reader users navigate a page, and they help SEO too. Paste your HTML to see your outline and catch problems."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <label class="lbl">HTML to check
        <textarea v-model="html" rows="14" class="field mt-1 font-mono text-sm" />
      </label>

      <div class="space-y-6">
        <div>
          <h2 class="text-sm font-medium text-mango-navy">Page outline</h2>
          <ul v-if="headings.length" class="mt-2 rounded-2xl border border-mango-sky p-4 text-sm">
            <li
              v-for="h in headings"
              :key="h.id"
              class="flex items-baseline gap-2 py-1"
              :style="{ paddingLeft: (h.level - 1) * 18 + 'px' }"
            >
              <span class="rounded bg-mango-sky px-1.5 py-0.5 font-mono text-xs text-mango-navy">H{{ h.level }}</span>
              <span :class="h.text ? '' : 'italic text-mango-red'">{{ h.text || '(empty)' }}</span>
            </li>
          </ul>
          <p v-else class="mt-2 text-sm text-mango-ink/50">No headings found.</p>
        </div>

        <div v-if="headings.length">
          <h2 class="text-sm font-medium text-mango-navy">Findings</h2>
          <p v-if="!issues.length" class="mt-2 rounded-xl bg-green-100 p-3 text-sm text-green-800">
            No structure problems found.
          </p>
          <ul v-else class="mt-2 space-y-2">
            <li
              v-for="(i, n) in issues"
              :key="n"
              class="rounded-xl p-3 text-sm"
              :class="i.level === 'error' ? 'bg-red-100 text-red-800' : 'bg-mango-yellow/40'"
            >
              {{ i.text }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </ToolShell>
</template>

<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const html = ref(
  '<img src="/team.jpg">\n<img src="/logo.png" alt="Mango Marketing logo">\n<img src="/divider.png" alt="">\n<img src="/IMG_2041.jpg" alt="IMG_2041.jpg">'
)

function judge(el) {
  if (!el.hasAttribute('alt')) {
    return { level: 'error', note: 'Missing alt attribute. Screen readers may read the file name instead.' }
  }
  const alt = el.getAttribute('alt').trim()
  if (alt === '' && el.getAttribute('alt') === '') {
    return { level: 'info', note: 'Empty alt: treated as decorative. Fine for spacers and ornaments, wrong for meaningful images.' }
  }
  if (!alt) return { level: 'info', note: 'Alt text is only spaces. Use alt="" for decorative images.' }
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(alt) || /^(img|image|photo|picture|dsc|screenshot|untitled)[-_ ]?\d*$/i.test(alt)) {
    return { level: 'warn', note: 'Looks like a file name or placeholder. Describe what the image shows or why it is there.' }
  }
  if (/^(image|photo|picture|graphic|icon) of\b/i.test(alt)) {
    return { level: 'warn', note: 'Screen readers already announce "image". Start with the description itself.' }
  }
  if (alt.length > 125) {
    return { level: 'warn', note: `Long alt text (${alt.length} characters). Aim for 125 or fewer and put detail in the page text.` }
  }
  return { level: 'ok', note: 'Looks good.' }
}

const results = computed(() => {
  if (!html.value.trim()) return []
  const doc = new DOMParser().parseFromString(html.value, 'text/html')
  return [...doc.querySelectorAll('img, input[type="image"], area')].map((el, i) => ({
    id: i,
    tag: el.tagName.toLowerCase(),
    src: el.getAttribute('src') || el.getAttribute('href') || '(no source)',
    alt: el.getAttribute('alt'),
    ...judge(el)
  }))
})

const count = (l) => results.value.filter((r) => r.level === l).length
const styles = {
  error: 'bg-red-100 text-red-800',
  warn: 'bg-mango-yellow/40 text-mango-ink',
  info: 'bg-mango-sky text-mango-navy',
  ok: 'bg-green-100 text-green-800'
}
const labels = { error: 'Fix', warn: 'Review', info: 'Check', ok: 'Pass' }
</script>

<template>
  <ToolShell
    title="Alt Text Checker"
    intro="Paste your page's HTML and find images that are missing alt text or have weak alt text. Alt text is a core ADA and WCAG requirement."
  >
    <label class="lbl">HTML to check <span class="hint">(right-click your page, View Page Source, and paste it here)</span>
      <textarea v-model="html" rows="8" class="field mt-1 font-mono text-sm" />
    </label>

    <div class="mt-8">
      <div class="flex flex-wrap gap-3 text-sm">
        <span class="rounded-full bg-red-100 px-3 py-1 text-red-800">{{ count('error') }} to fix</span>
        <span class="rounded-full bg-mango-yellow/40 px-3 py-1">{{ count('warn') }} to review</span>
        <span class="rounded-full bg-mango-sky px-3 py-1 text-mango-navy">{{ count('info') }} decorative</span>
        <span class="rounded-full bg-green-100 px-3 py-1 text-green-800">{{ count('ok') }} pass</span>
      </div>

      <ul v-if="results.length" class="mt-5 divide-y divide-mango-sky rounded-2xl border border-mango-sky">
        <li v-for="r in results" :key="r.id" class="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0 text-sm">
            <p class="break-all font-mono text-xs text-mango-ink/60">&lt;{{ r.tag }}&gt; {{ r.src }}</p>
            <p class="mt-1">
              <span class="text-mango-ink/50">alt:</span>
              <span v-if="r.alt === null" class="italic text-mango-red">not set</span>
              <span v-else>"{{ r.alt }}"</span>
            </p>
            <p class="mt-1 text-mango-ink/70">{{ r.note }}</p>
          </div>
          <span class="h-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold" :class="styles[r.level]">
            {{ labels[r.level] }}
          </span>
        </li>
      </ul>
      <p v-else class="mt-5 text-sm text-mango-ink/60">No images found.</p>
      <p class="mt-4 text-xs text-mango-ink/60">
        This is an automated first pass. Only a person can judge whether alt text is accurate and useful.
      </p>
    </div>
  </ToolShell>
</template>

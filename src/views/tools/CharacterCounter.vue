<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const text = ref('')
const copied = ref(false)

const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter() : null
const count = (s) => (segmenter ? [...segmenter.segment(s)].length : [...s].length)

// Common limits. Platforms change them, so treat as a guide.
const limits = [
  { name: 'X (Twitter) post', max: 280, x: true },
  { name: 'Bluesky post', max: 300 },
  { name: 'Threads post', max: 500 },
  { name: 'LinkedIn post', max: 3000 },
  { name: 'Instagram caption', max: 2200 },
  { name: 'YouTube title', max: 100 },
  { name: 'Google Ads headline', max: 30 },
  { name: 'Google Ads description', max: 90 },
  { name: 'SEO page title', max: 60 },
  { name: 'Meta description', max: 155 },
  { name: 'SMS (one message)', max: 160 }
]

const total = computed(() => count(text.value))
// X counts every link as 23 characters
const xTotal = computed(() => count(text.value.replace(/https?:\/\/\S+/g, 'x'.repeat(23))))

const rows = computed(() =>
  limits.map((l) => {
    const used = l.x ? xTotal.value : total.value
    const pct = Math.min(100, (used / l.max) * 100)
    const state = used > l.max ? 'over' : used / l.max >= 0.9 ? 'near' : 'ok'
    return { ...l, used, pct, state, left: l.max - used }
  })
)

const tags = computed(() => {
  const all = text.value.match(/#[\p{L}\p{N}_]+/gu) || []
  return [...new Set(all)]
})
const words = computed(() => (text.value.match(/[\p{L}\p{N}'’-]+/gu) || []).length)
const lines = computed(() => (text.value ? text.value.split('\n').length : 0))

const bar = { ok: 'bg-green-600', near: 'bg-mango-yellow', over: 'bg-mango-red' }

async function copyTags() {
  try {
    await navigator.clipboard.writeText(tags.value.join(' '))
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    /* clipboard unavailable */
  }
}
</script>

<template>
  <ToolShell
    title="Character & Hashtag Counter"
    intro="Check your text against the limits for social posts, ads, page titles and text messages, and review your hashtags."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Your text
          <textarea v-model="text" rows="10" class="field mt-1" placeholder="Type or paste your post, ad or title…" />
        </label>
        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="rounded-2xl bg-mango-sky/40 p-3"><p class="text-xs text-mango-ink/60">Characters</p><p class="font-display text-2xl text-mango-navy">{{ total }}</p></div>
          <div class="rounded-2xl bg-mango-sky/40 p-3"><p class="text-xs text-mango-ink/60">Words</p><p class="font-display text-2xl text-mango-navy">{{ words }}</p></div>
          <div class="rounded-2xl bg-mango-sky/40 p-3"><p class="text-xs text-mango-ink/60">Lines</p><p class="font-display text-2xl text-mango-navy">{{ lines }}</p></div>
        </div>

        <div class="rounded-2xl border border-mango-sky p-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-medium text-mango-navy">Hashtags ({{ tags.length }})</h2>
            <button class="btn btn-ghost !px-3 !py-1 !text-xs" :disabled="!tags.length" @click="copyTags">{{ copied ? 'Copied!' : 'Copy' }}</button>
          </div>
          <p v-if="tags.length" class="mt-2 flex flex-wrap gap-2 text-sm">
            <span v-for="t in tags" :key="t" class="rounded-full bg-mango-sky px-3 py-1 text-mango-navy">{{ t }}</span>
          </p>
          <p v-else class="mt-2 text-sm text-mango-ink/50">No hashtags yet.</p>
          <p v-if="tags.length > 30" class="mt-2 text-xs text-mango-red" role="alert">Instagram allows at most 30 hashtags per post.</p>
        </div>
      </div>

      <ul class="space-y-3">
        <li v-for="r in rows" :key="r.name" class="text-sm">
          <div class="flex justify-between">
            <span class="font-medium">{{ r.name }}</span>
            <span :class="r.state === 'over' ? 'font-semibold text-mango-red' : 'text-mango-ink/60'">
              {{ r.used }} / {{ r.max }}
              <span v-if="r.state === 'over'">({{ -r.left }} over)</span>
              <span v-else>({{ r.left }} left)</span>
            </span>
          </div>
          <div class="mt-1 h-2 overflow-hidden rounded-full bg-mango-sky/50" role="img" :aria-label="`${r.name}: ${r.used} of ${r.max}`">
            <div class="h-full rounded-full transition-all" :class="bar[r.state]" :style="{ width: r.pct + '%' }" />
          </div>
        </li>
        <li class="pt-2 text-xs text-mango-ink/60">
          X counts every link as 23 characters. Platform limits change, so check before a big campaign.
        </li>
      </ul>
    </div>
  </ToolShell>
</template>

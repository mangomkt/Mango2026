<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const text = ref('')
const phrase = ref(1)

const stop = new Set(
  'a about above after again all also am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers him his how i if in into is it its just me more most my no nor not now of off on once only or other our out over own same she should so some such than that the their them then there these they this those through to too under until up us very was we were what when where which while who why will with would you your'.split(' ')
)

const words = computed(() => text.value.match(/[\p{L}\p{N}'’-]+/gu) || [])
const sentences = computed(() => text.value.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim()).length)
const paragraphs = computed(() => text.value.split(/\n\s*\n/).filter((s) => s.trim()).length)

function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return 0
  if (w.length <= 3) return 1
  const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g)
  return m ? m.length : 1
}

const stats = computed(() => {
  const w = words.value.length
  const s = Math.max(sentences.value, w ? 1 : 0)
  const syl = words.value.reduce((n, x) => n + syllables(x), 0)
  const flesch = w ? 206.835 - 1.015 * (w / s) - 84.6 * (syl / w) : 0
  const grade = w ? 0.39 * (w / s) + 11.8 * (syl / w) - 15.59 : 0
  return {
    words: w,
    chars: text.value.length,
    noSpaces: text.value.replace(/\s/g, '').length,
    sentences: sentences.value,
    paragraphs: paragraphs.value,
    minutes: w ? Math.max(1, Math.round(w / 225)) : 0,
    flesch: Math.max(0, Math.min(100, flesch)),
    grade: Math.max(0, grade)
  }
})

const level = computed(() => {
  const f = stats.value.flesch
  if (!stats.value.words) return ''
  if (f >= 80) return 'Easy to read'
  if (f >= 60) return 'Plain English'
  if (f >= 50) return 'Fairly difficult'
  if (f >= 30) return 'Difficult'
  return 'Very difficult'
})

const keywords = computed(() => {
  const toks = words.value.map((w) => w.toLowerCase().replace(/^['’-]+|['’-]+$/g, '')).filter(Boolean)
  const counts = new Map()
  if (phrase.value === 1) {
    toks.forEach((t) => {
      if (!stop.has(t) && t.length > 2) counts.set(t, (counts.get(t) || 0) + 1)
    })
  } else {
    for (let i = 0; i < toks.length - 1; i++) {
      if (stop.has(toks[i]) || stop.has(toks[i + 1])) continue
      const k = toks[i] + ' ' + toks[i + 1]
      counts.set(k, (counts.get(k) || 0) + 1)
    }
  }
  const total = toks.length || 1
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([k, n]) => ({ k, n, pct: (n / total) * 100 }))
})

const tiles = computed(() => [
  ['Words', stats.value.words],
  ['Characters', stats.value.chars],
  ['No spaces', stats.value.noSpaces],
  ['Sentences', stats.value.sentences],
  ['Paragraphs', stats.value.paragraphs],
  ['Reading time', stats.value.minutes + ' min']
])
</script>

<template>
  <ToolShell
    title="Word Counter & Keyword Density"
    intro="Paste your copy to count words, check reading level and see which keywords you use most. Useful for blog posts and landing pages."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <label class="lbl">Your text
        <textarea v-model="text" rows="16" class="field mt-1" placeholder="Paste or type here…" />
      </label>

      <div class="space-y-6">
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div v-for="t in tiles" :key="t[0]" class="rounded-2xl bg-mango-sky/40 p-4">
            <p class="text-xs text-mango-ink/60">{{ t[0] }}</p>
            <p class="font-display text-2xl text-mango-navy">{{ t[1] }}</p>
          </div>
        </div>

        <div v-if="stats.words" class="rounded-2xl border border-mango-sky p-4 text-sm">
          Readability: <strong>{{ level }}</strong>
          <span class="text-mango-ink/60">
            (Flesch score {{ Math.round(stats.flesch) }}, about grade {{ stats.grade.toFixed(1) }}). Web copy usually works best at a score of 60 or higher.
          </span>
        </div>

        <div>
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-medium text-mango-navy">Top keywords</h2>
            <select v-model.number="phrase" class="rounded-lg border border-mango-sky px-2 py-1 text-sm" aria-label="Keyword length">
              <option :value="1">Single words</option>
              <option :value="2">Two-word phrases</option>
            </select>
          </div>
          <table v-if="keywords.length" class="mt-2 w-full text-sm">
            <tbody>
              <tr v-for="k in keywords" :key="k.k" class="border-b border-mango-sky/60">
                <td class="py-2">{{ k.k }}</td>
                <td class="py-2 text-right">{{ k.n }}</td>
                <td class="py-2 text-right text-mango-ink/60">{{ k.pct.toFixed(1) }}%</td>
              </tr>
            </tbody>
          </table>
          <p v-else class="mt-2 text-sm text-mango-ink/50">Keywords appear here once you add text.</p>
        </div>
      </div>
    </div>
  </ToolShell>
</template>

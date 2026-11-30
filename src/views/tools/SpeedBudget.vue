<script setup>
import { reactive, ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const sizes = reactive({ html: 40, css: 60, js: 350, images: 1200, fonts: 100, other: 50 })
const requests = ref(60)
const goal = ref(3)
const profileKey = ref('fast3g')

const profiles = {
  slow3g: { label: 'Slow 3G', mbps: 0.4, rtt: 400 },
  fast3g: { label: 'Mobile (Lighthouse default)', mbps: 1.6, rtt: 150 },
  fourg: { label: '4G', mbps: 9, rtt: 70 },
  broadband: { label: 'Broadband', mbps: 30, rtt: 20 }
}

const labels = {
  html: 'HTML', css: 'CSS', js: 'JavaScript', images: 'Images', fonts: 'Fonts', other: 'Other'
}
const colors = {
  html: 'bg-mango-navy', css: 'bg-mango-sky', js: 'bg-mango-yellow', images: 'bg-mango-red', fonts: 'bg-mango-ink', other: 'bg-mango-ink/40'
}

const num = (v) => Math.max(0, Number(v) || 0)
const totalKb = computed(() => Object.values(sizes).reduce((n, v) => n + num(v), 0))
const p = computed(() => profiles[profileKey.value])

// Rough model: connection setup + request round trips (6 in parallel) + raw transfer time
const overhead = computed(() => (p.value.rtt / 1000) * (3 + Math.ceil(num(requests.value) / 6)))
const transfer = computed(() => (totalKb.value * 1024 * 8) / (p.value.mbps * 1e6))
const seconds = computed(() => overhead.value + transfer.value)
const maxKb = computed(() => Math.max(0, Math.floor(((num(goal.value) - overhead.value) * p.value.mbps * 1e6) / 8 / 1024)))
const ok = computed(() => seconds.value <= num(goal.value))

const tips = computed(() => {
  const t = []
  const total = totalKb.value || 1
  if (sizes.images / total > 0.5) t.push({ text: 'Images are over half of your page weight. Compress them and use WebP.', link: '/tools/image-compressor' })
  if (num(sizes.js) > 300) t.push({ text: 'JavaScript is heavy (over 300 KB). Remove unused scripts and load the rest lazily.' })
  if (num(requests.value) > 80) t.push({ text: 'Many requests. Combine files, remove unused plugins and lazy-load below-the-fold content.' })
  if (num(sizes.fonts) > 150) t.push({ text: 'Fonts are heavy. Use fewer weights and the WOFF2 format.' })
  if (!t.length) t.push({ text: 'Nothing stands out. Measure the real page with Lighthouse or PageSpeed Insights to confirm.' })
  return t
})

const mb = (kb) => (kb >= 1024 ? (kb / 1024).toFixed(2) + ' MB' : Math.round(kb) + ' KB')
</script>

<template>
  <ToolShell
    title="Page Speed Budget Calculator"
    intro="Enter your page's file sizes to estimate load time on different connections and see how much weight you can afford."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <p class="text-sm text-mango-ink/60">Transfer sizes in KB. Find them in your browser's Network tab.</p>
        <div class="grid grid-cols-2 gap-4">
          <label v-for="(_, k) in sizes" :key="k" class="lbl">{{ labels[k] }} (KB)
            <input v-model="sizes[k]" type="number" min="0" class="field mt-1" />
          </label>
          <label class="lbl">Requests
            <input v-model="requests" type="number" min="1" class="field mt-1" />
          </label>
          <label class="lbl">Goal (seconds)
            <input v-model="goal" type="number" min="0.5" step="0.5" class="field mt-1" />
          </label>
        </div>
        <label class="lbl">Connection
          <select v-model="profileKey" class="field mt-1">
            <option v-for="(pr, k) in profiles" :key="k" :value="k">{{ pr.label }} ({{ pr.mbps }} Mbps, {{ pr.rtt }} ms)</option>
          </select>
        </label>
      </div>

      <div class="space-y-6">
        <div class="rounded-3xl p-6" :class="ok ? 'bg-green-100' : 'bg-red-100'">
          <p class="text-sm" :class="ok ? 'text-green-800' : 'text-red-800'">Estimated load time</p>
          <p class="font-display text-5xl" :class="ok ? 'text-green-800' : 'text-red-800'">{{ seconds.toFixed(1) }} s</p>
          <p class="mt-2 text-sm" :class="ok ? 'text-green-800' : 'text-red-800'">
            {{ ok ? 'Within' : 'Over' }} your {{ goal }} s goal. Page weight {{ mb(totalKb) }}; to hit the goal on this connection keep it under about {{ mb(maxKb) }}.
          </p>
        </div>

        <div>
          <div class="flex h-4 overflow-hidden rounded-full bg-mango-sky/40" role="img" aria-label="Page weight breakdown">
            <div v-for="(_, k) in sizes" :key="k" :class="colors[k]" :style="{ width: (num(sizes[k]) / (totalKb || 1)) * 100 + '%' }" />
          </div>
          <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <li v-for="(_, k) in sizes" :key="k" class="flex items-center gap-1.5">
              <span class="h-3 w-3 rounded-full" :class="colors[k]" />{{ labels[k] }} {{ Math.round((num(sizes[k]) / (totalKb || 1)) * 100) }}%
            </li>
          </ul>
        </div>

        <ul class="space-y-2">
          <li v-for="(t, i) in tips" :key="i" class="rounded-xl bg-mango-yellow/30 p-3 text-sm">
            {{ t.text }}
            <RouterLink v-if="t.link" :to="t.link" class="font-semibold underline">Open the tool.</RouterLink>
          </li>
        </ul>
        <p class="text-xs text-mango-ink/60">A simplified estimate. Real load times also depend on server speed, caching and rendering.</p>
      </div>
    </div>
  </ToolShell>
</template>

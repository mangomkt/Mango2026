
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

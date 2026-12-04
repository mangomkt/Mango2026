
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

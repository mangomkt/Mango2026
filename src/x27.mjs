
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import { brandSwatches } from '../../data/site'
import { normalizeHex, contrastRatio, suggestForeground } from '../../utils/color'

const fgText = ref('#2C5071')
const bgText = ref('#FFFFFF')

const fg = computed(() => normalizeHex(fgText.value))
const bg = computed(() => normalizeHex(bgText.value))
const valid = computed(() => fg.value && bg.value)
const ratio = computed(() => (valid.value ? contrastRatio(fg.value, bg.value) : 0))
const ratioLabel = computed(() => (Math.floor(ratio.value * 100) / 100).toFixed(2) + ':1')

const checks = computed(() => [
  { label: 'Normal text', level: 'AA', need: 4.5 },
  { label: 'Normal text', level: 'AAA', need: 7 },
  { label: 'Large text (18pt+ or 14pt bold)', level: 'AA', need: 3 },
  { label: 'Large text (18pt+ or 14pt bold)', level: 'AAA', need: 4.5 },
  { label: 'UI components and graphics', level: 'AA', need: 3 }
].map((c) => ({ ...c, pass: ratio.value >= c.need })))

const suggestion = computed(() => {
  if (!valid.value || ratio.value >= 4.5) return null
  return suggestForeground(fg.value, bg.value, 4.5)
})

function swap() {
  ;[fgText.value, bgText.value] = [bgText.value, fgText.value]
}
function applySuggestion() {
  fgText.value = suggestion.value
}
const input = 'w-full rounded-xl border border-mango-sky px-3 py-2 font-mono text-sm uppercase focus:border-mango-red focus:outline-none'

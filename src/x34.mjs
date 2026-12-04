
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'
import { normalizeHex, toRgb, rgbToHsl, hslToHex, mixColors, bestText } from '../../utils/color'

const baseText = ref('#D03F28')
const base = computed(() => normalizeHex(baseText.value))

const scaleDef = [
  [50, '#FFFFFF', 0.92], [100, '#FFFFFF', 0.82], [200, '#FFFFFF', 0.65], [300, '#FFFFFF', 0.45],
  [400, '#FFFFFF', 0.22], [500, null, 0], [600, '#000000', 0.15], [700, '#000000', 0.3],
  [800, '#000000', 0.45], [900, '#000000', 0.6]
]

const scale = computed(() => {
  if (!base.value) return []
  return scaleDef.map(([step, end, t]) => {
    const hex = end ? mixColors(base.value, end, t) : base.value
    return { step, hex, text: bestText(hex) }
  })
})

const harmonies = computed(() => {
  if (!base.value) return []
  const [h, s, l] = rgbToHsl(toRgb(base.value))
  return [
    ['Base', 0], ['Complementary', 180], ['Analogous', 30], ['Analogous', -30], ['Triadic', 120], ['Triadic', 240]
  ].map(([name, deg]) => {
    const hex = deg ? hslToHex(h + deg, s, l) : base.value
    return { name, hex, text: bestText(hex) }
  })
})

const css = computed(() =>
  scale.value.map((s) => `  --color-brand-${s.step}: ${s.hex.toLowerCase()};`).join('\n')
)
const tailwind = computed(() => (scale.value.length ? `@theme {\n${css.value}\n}` : ''))
const aa = (r) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA Large' : 'Fail')

<script setup>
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
</script>

<template>
  <ToolShell
    title="Accessible Palette Generator"
    intro="Turn one brand color into a full shade scale and matching colors, with the readable text color and WCAG rating for every swatch."
  >
    <div class="flex items-end gap-4">
      <label class="lbl">Base color
        <div class="mt-1 flex items-center gap-3">
          <input
            type="color"
            :value="base || '#000000'"
            aria-label="Base color picker"
            class="h-12 w-16 cursor-pointer rounded-lg border border-mango-sky bg-white p-1"
            @input="(e) => (baseText = e.target.value)"
          />
          <input v-model="baseText" maxlength="7" class="field w-36 font-mono uppercase" />
        </div>
      </label>
    </div>
    <p v-if="!base" role="alert" class="mt-2 text-sm text-mango-red">Enter a valid hex color, like #D03F28.</p>

    <template v-if="base">
      <h2 class="mt-10 font-display text-2xl text-mango-navy">Shade scale</h2>
      <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <li
          v-for="s in scale"
          :key="s.step"
          class="rounded-2xl p-4 text-sm"
          :style="{ background: s.hex, color: s.text.color }"
        >
          <p class="font-semibold">{{ s.step }}</p>
          <p class="font-mono text-xs">{{ s.hex }}</p>
          <p class="mt-2 text-xs">{{ s.text.color === '#FFFFFF' ? 'White' : 'Black' }} text<br />{{ s.text.ratio.toFixed(1) }}:1 · {{ aa(s.text.ratio) }}</p>
        </li>
      </ul>

      <h2 class="mt-10 font-display text-2xl text-mango-navy">Matching colors</h2>
      <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <li
          v-for="(h, i) in harmonies"
          :key="i"
          class="rounded-2xl p-4 text-sm"
          :style="{ background: h.hex, color: h.text.color }"
        >
          <p class="font-semibold">{{ h.name }}</p>
          <p class="font-mono text-xs">{{ h.hex }}</p>
          <p class="mt-2 text-xs">{{ h.text.ratio.toFixed(1) }}:1 · {{ aa(h.text.ratio) }}</p>
        </li>
      </ul>

      <div class="mt-10 grid gap-8 md:grid-cols-2">
        <CodeBlock :text="css" label="CSS variables" />
        <CodeBlock :text="tailwind" label="Tailwind CSS v4 theme" />
      </div>
      <p class="mt-4 text-xs text-mango-ink/60">
        Ratings use the best of black or white text on each swatch. Check your actual pairings with the
        <RouterLink to="/tools/contrast" class="font-semibold underline">contrast checker</RouterLink>.
      </p>
    </template>
  </ToolShell>
</template>

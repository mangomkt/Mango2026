<script setup>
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
</script>

<template>
  <ToolShell
    title="Color Contrast Checker"
    intro="Check whether your text and background colors meet WCAG accessibility guidelines, a core part of ADA website compliance."
  >
    <div class="grid gap-8 lg:grid-cols-2">
      <div class="space-y-6">
        <div v-for="f in [{ id: 'fg', label: 'Text color', model: fgText, color: fg }, { id: 'bg', label: 'Background color', model: bgText, color: bg }]" :key="f.id">
          <label :for="f.id" class="text-sm font-medium text-mango-navy">{{ f.label }}</label>
          <div class="mt-1 flex items-center gap-3">
            <input
              type="color"
              :value="f.color || '#000000'"
              :aria-label="f.label + ' picker'"
              class="h-11 w-14 cursor-pointer rounded-lg border border-mango-sky bg-white p-1"
              @input="(e) => (f.id === 'fg' ? (fgText = e.target.value) : (bgText = e.target.value))"
            />
            <input
              :id="f.id"
              :value="f.model"
              :class="input"
              maxlength="7"
              @input="(e) => (f.id === 'fg' ? (fgText = e.target.value) : (bgText = e.target.value))"
            />
          </div>
          <p v-if="!f.color" class="mt-1 text-xs text-mango-red" role="alert">Enter a valid hex color, like #2C5071.</p>
        </div>

        <button class="btn btn-ghost" @click="swap">Swap colors</button>

        <div>
          <p class="text-sm font-medium text-mango-navy">Mango brand colors</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <button
              v-for="s in brandSwatches"
              :key="s.hex"
              class="flex items-center gap-2 rounded-full border border-mango-sky px-3 py-1 text-xs hover:bg-mango-sky/40"
              :title="'Use as text color'"
              @click="fgText = s.hex"
            >
              <span class="h-4 w-4 rounded-full border border-black/10" :style="{ background: s.hex }" />
              {{ s.name }}
            </button>
          </div>
          <p class="mt-1 text-xs text-mango-ink/60">Click to set the text color.</p>
        </div>
      </div>

      <div v-if="valid" class="space-y-6">
        <div class="rounded-3xl border border-mango-sky p-8" :style="{ background: bg, color: fg }">
          <p class="text-3xl font-bold">Large sample text</p>
          <p class="mt-2">Normal sample text. The quick brown fox jumps over the lazy dog.</p>
        </div>

        <div>
          <p class="text-sm text-mango-ink/60">Contrast ratio</p>
          <p class="font-display text-5xl text-mango-navy">{{ ratioLabel }}</p>
        </div>

        <ul class="divide-y divide-mango-sky rounded-2xl border border-mango-sky">
          <li v-for="c in checks" :key="c.label + c.level" class="flex items-center justify-between gap-3 px-4 py-3 text-sm">
            <span>{{ c.label }} <strong>{{ c.level }}</strong> <span class="text-mango-ink/50">(needs {{ c.need }}:1)</span></span>
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold"
              :class="c.pass ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
            >
              {{ c.pass ? 'Pass' : 'Fail' }}
            </span>
          </li>
        </ul>

        <div v-if="suggestion" class="flex flex-wrap items-center gap-3 rounded-2xl bg-mango-yellow/30 p-4 text-sm">
          <span class="h-8 w-8 rounded-full border border-black/10" :style="{ background: suggestion }" />
          <span>Closest text color that passes AA: <strong class="font-mono">{{ suggestion }}</strong></span>
          <button class="btn btn-primary !px-4 !py-2" @click="applySuggestion">Use it</button>
        </div>
      </div>
    </div>
  </ToolShell>
</template>

<script setup>
import { ref } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

// Machado et al. (2009) matrices, severity 1.0, applied in linear RGB
const modes = [
  { key: 'protanopia', label: 'Protanopia (no red)', m: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998] },
  { key: 'deuteranopia', label: 'Deuteranopia (no green)', m: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881] },
  { key: 'tritanopia', label: 'Tritanopia (no blue)', m: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039] },
  { key: 'achromatopsia', label: 'Achromatopsia (no color)', m: null }
]

const MAX = 800
const original = ref('')
const results = ref([])
const error = ref('')

const lin = new Float32Array(256)
for (let i = 0; i < 256; i++) {
  const c = i / 255
  lin[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}
const toSrgb = (v) => {
  v = Math.min(1, Math.max(0, v))
  return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055))
}

function simulate(img, mode) {
  const scale = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  ctx.drawImage(img, 0, 0, w, h)
  const data = ctx.getImageData(0, 0, w, h)
  const px = data.data
  for (let i = 0; i < px.length; i += 4) {
    const r = lin[px[i]]
    const g = lin[px[i + 1]]
    const b = lin[px[i + 2]]
    if (mode.m) {
      const m = mode.m
      px[i] = toSrgb(m[0] * r + m[1] * g + m[2] * b)
      px[i + 1] = toSrgb(m[3] * r + m[4] * g + m[5] * b)
      px[i + 2] = toSrgb(m[6] * r + m[7] * g + m[8] * b)
    } else {
      const y = toSrgb(0.2126 * r + 0.7152 * g + 0.0722 * b)
      px[i] = px[i + 1] = px[i + 2] = y
    }
  }
  ctx.putImageData(data, 0, 0)
  return c.toDataURL('image/png')
}

function run(src) {
  error.value = ''
  const img = new Image()
  img.onload = () => {
    original.value = src
    results.value = modes.map((m) => ({ ...m, url: simulate(img, m) }))
  }
  img.onerror = () => (error.value = 'That file could not be read as an image.')
  img.src = src
}

function onFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    error.value = 'Please choose an image file.'
    return
  }
  const reader = new FileReader()
  reader.onload = () => run(reader.result)
  reader.readAsDataURL(file)
}
</script>

<template>
  <ToolShell
    title="Color Blindness Simulator"
    intro="See how your design, logo or screenshot looks to people with common types of color blindness. Your image never leaves your browser."
  >
    <div class="flex flex-wrap items-center gap-3">
      <label class="btn btn-primary cursor-pointer">
        Choose an image
        <input type="file" accept="image/*" class="sr-only" @change="onFile" />
      </label>
      <button class="btn btn-ghost" @click="run('/logo.png')">Try the Mango logo</button>
    </div>
    <p v-if="error" role="alert" class="mt-3 text-sm text-mango-red">{{ error }}</p>

    <div v-if="original" class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <figure>
        <img :src="original" alt="Original image" class="w-full rounded-2xl border border-mango-sky bg-white object-contain" />
        <figcaption class="mt-2 text-sm font-medium text-mango-navy">Original</figcaption>
      </figure>
      <figure v-for="r in results" :key="r.key">
        <img :src="r.url" :alt="r.label + ' simulation'" class="w-full rounded-2xl border border-mango-sky bg-white object-contain" />
        <figcaption class="mt-2 text-sm font-medium text-mango-navy">{{ r.label }}</figcaption>
      </figure>
    </div>
    <p v-if="original" class="mt-6 text-xs text-mango-ink/60">
      Simulations are approximations. About 1 in 12 men and 1 in 200 women have some form of color vision deficiency, so never rely on color alone to convey meaning.
    </p>
  </ToolShell>
</template>

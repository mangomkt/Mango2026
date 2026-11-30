<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const sizes = [
  { n: 16, file: 'favicon-16x16.png' },
  { n: 32, file: 'favicon-32x32.png' },
  { n: 48, file: 'favicon-48x48.png' },
  { n: 180, file: 'apple-touch-icon.png' },
  { n: 192, file: 'android-chrome-192x192.png' },
  { n: 512, file: 'android-chrome-512x512.png' }
]

const src = ref(null)
const error = ref('')
const pad = ref(8)
const fill = ref(false)
const bg = ref('#FFFFFF')

function render(n) {
  const c = document.createElement('canvas')
  c.width = c.height = n
  const ctx = c.getContext('2d')
  if (fill.value) {
    ctx.fillStyle = bg.value
    ctx.fillRect(0, 0, n, n)
  }
  const img = src.value
  const inner = n * (1 - (Number(pad.value) / 100) * 2)
  const scale = Math.min(inner / img.naturalWidth, inner / img.naturalHeight)
  const w = img.naturalWidth * scale
  const h = img.naturalHeight * scale
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, (n - w) / 2, (n - h) / 2, w, h)
  return c
}

const icons = computed(() => (src.value ? sizes.map((s) => ({ ...s, url: render(s.n).toDataURL('image/png') })) : []))

function load(url) {
  error.value = ''
  const img = new Image()
  img.onload = () => {
    if (!img.naturalWidth) {
      error.value = 'That image has no size. Try a PNG or JPG.'
      return
    }
    src.value = img
  }
  img.onerror = () => (error.value = 'That file could not be read as an image.')
  img.src = url
}
function onFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => load(reader.result)
  reader.readAsDataURL(file)
}

function bytes(dataUrl) {
  const bin = atob(dataUrl.split(',')[1])
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return arr
}

// ICO files can hold PNG images directly (supported by all modern browsers)
function downloadIco() {
  const list = [16, 32, 48].map((n) => ({ n, data: bytes(render(n).toDataURL('image/png')) }))
  const head = 6 + 16 * list.length
  const total = head + list.reduce((t, i) => t + i.data.length, 0)
  const buf = new ArrayBuffer(total)
  const dv = new DataView(buf)
  dv.setUint16(0, 0, true)
  dv.setUint16(2, 1, true)
  dv.setUint16(4, list.length, true)
  let offset = head
  list.forEach((img, i) => {
    const p = 6 + i * 16
    dv.setUint8(p, img.n)
    dv.setUint8(p + 1, img.n)
    dv.setUint8(p + 2, 0)
    dv.setUint8(p + 3, 0)
    dv.setUint16(p + 4, 1, true)
    dv.setUint16(p + 6, 32, true)
    dv.setUint32(p + 8, img.data.length, true)
    dv.setUint32(p + 12, offset, true)
    new Uint8Array(buf, offset, img.data.length).set(img.data)
    offset += img.data.length
  })
  const href = URL.createObjectURL(new Blob([buf], { type: 'image/x-icon' }))
  const a = document.createElement('a')
  a.href = href
  a.download = 'favicon.ico'
  a.click()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

const snippet = `<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<!-- In your web app manifest -->
"icons": [
  { "src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
  { "src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
]`
</script>

<template>
  <ToolShell
    title="Favicon & App Icon Generator"
    intro="Upload one logo and get every icon size for browsers, iPhones, Android and web apps, plus the code to add them."
  >
    <div class="flex flex-wrap items-center gap-3">
      <label class="btn btn-primary cursor-pointer">
        Choose a logo
        <input type="file" accept="image/*" class="sr-only" @change="onFile" />
      </label>
      <button class="btn btn-ghost" @click="load('/logo.png')">Try the Mango logo</button>
    </div>
    <p v-if="error" role="alert" class="mt-3 text-sm text-mango-red">{{ error }}</p>
    <p class="mt-3 text-xs text-mango-ink/60">Use a square image of at least 512 x 512 px for best results.</p>

    <div v-if="src" class="mt-8 grid gap-10 lg:grid-cols-3">
      <div class="space-y-4">
        <label class="lbl">Padding: {{ pad }}%
          <input v-model="pad" type="range" min="0" max="20" class="mt-2 w-full accent-[#D03F28]" />
        </label>
        <label class="flex items-center gap-2 text-sm">
          <input v-model="fill" type="checkbox" /> Fill background
        </label>
        <input v-if="fill" v-model="bg" type="color" aria-label="Background color" class="h-11 w-full cursor-pointer rounded-lg border border-mango-sky bg-white p-1" />
        <p class="text-xs text-mango-ink/60">iPhones fill transparent icons with black, so a filled background suits the Apple icon.</p>
        <button class="btn btn-ghost" @click="downloadIco">Download favicon.ico</button>
      </div>

      <div class="lg:col-span-2">
        <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <li v-for="i in icons" :key="i.file" class="rounded-2xl border border-mango-sky p-4 text-center">
            <div class="flex h-24 items-center justify-center rounded-lg bg-[conic-gradient(#eee_25%,#fff_0_50%,#eee_0_75%,#fff_0)] bg-[length:16px_16px]">
              <img :src="i.url" :alt="i.n + ' pixel icon'" :style="{ width: Math.min(i.n, 88) + 'px', height: Math.min(i.n, 88) + 'px' }" />
            </div>
            <p class="mt-2 text-xs font-medium">{{ i.n }} x {{ i.n }}</p>
            <a :href="i.url" :download="i.file" class="mt-1 block break-all text-xs font-semibold text-mango-red underline">{{ i.file }}</a>
          </li>
        </ul>
        <div class="mt-8">
          <CodeBlock :text="snippet" label="Add this to your site" />
        </div>
      </div>
    </div>
  </ToolShell>
</template>

<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const files = ref([])
const results = ref([])
const busy = ref(false)
const fmt = ref('image/webp')
const maxW = ref(1600)
const quality = ref(80)

const ext = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' }
let timer = null
let runId = 0

const kb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(2) + ' MB' : Math.round(n / 1024) + ' KB')

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('unreadable'))
    }
    img.src = url
  })
}
const toBlob = (canvas, type, q) => new Promise((r) => canvas.toBlob(r, type, q))

function revoke() {
  results.value.forEach((r) => r.url && URL.revokeObjectURL(r.url))
}

async function process() {
  const id = ++runId
  busy.value = true
  const out = []
  for (const file of files.value) {
    const base = file.name.replace(/\.[^.]+$/, '')
    try {
      const img = await loadImage(file)
      if (!img.naturalWidth) throw new Error('no size')
      const mw = Number(maxW.value) || 0
      const scale = mw ? Math.min(1, mw / img.naturalWidth) : 1
      const w = Math.max(1, Math.round(img.naturalWidth * scale))
      const h = Math.max(1, Math.round(img.naturalHeight * scale))
      const c = document.createElement('canvas')
      c.width = w
      c.height = h
      const ctx = c.getContext('2d')
      if (fmt.value === 'image/jpeg') {
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, w, h)
      }
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, w, h)
      const blob = await toBlob(c, fmt.value, Number(quality.value) / 100)
      if (id !== runId) return
      if (!blob) throw new Error('encode failed')
      out.push({
        name: `${base}.${ext[blob.type] || 'png'}`,
        from: file.size,
        to: blob.size,
        w,
        h,
        url: URL.createObjectURL(blob),
        fellBack: blob.type !== fmt.value
      })
    } catch {
      out.push({ name: file.name, error: true })
    }
  }
  if (id !== runId) return
  revoke()
  results.value = out
  busy.value = false
}

function onFiles(e) {
  files.value = [...(e.target.files || [])].filter((f) => f.type.startsWith('image/'))
  if (files.value.length) process()
}

watch([fmt, maxW, quality], () => {
  clearTimeout(timer)
  if (files.value.length) timer = setTimeout(process, 300)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  runId++
  revoke()
})

const totals = computed(() => {
  const ok = results.value.filter((r) => !r.error)
  const from = ok.reduce((n, r) => n + r.from, 0)
  const to = ok.reduce((n, r) => n + r.to, 0)
  return { from, to, pct: from ? Math.round((1 - to / from) * 100) : 0 }
})
</script>

<template>
  <ToolShell
    title="Image Compressor & Resizer"
    intro="Shrink and resize images for faster pages. Faster pages rank better and convert better. Your images never leave your browser."
  >
    <div class="grid gap-10 lg:grid-cols-3">
      <div class="space-y-4">
        <label class="btn btn-primary cursor-pointer">
          Choose images
          <input type="file" accept="image/*" multiple class="sr-only" @change="onFiles" />
        </label>
        <label class="lbl">Format
          <select v-model="fmt" class="field mt-1">
            <option value="image/webp">WebP (smallest, recommended)</option>
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG (lossless, resize only)</option>
          </select>
        </label>
        <label class="lbl">Maximum width (px) <span class="hint">(0 for original size)</span>
          <input v-model="maxW" type="number" min="0" class="field mt-1" />
        </label>
        <label v-if="fmt !== 'image/png'" class="lbl">Quality: {{ quality }}
          <input v-model="quality" type="range" min="30" max="100" class="mt-2 w-full accent-[#D03F28]" />
        </label>
        <p class="text-xs text-mango-ink/60">Tip: 1600 px wide and quality 75 to 85 suits most website photos.</p>
      </div>

      <div class="lg:col-span-2">
        <p v-if="busy" class="text-sm text-mango-ink/60" role="status">Working…</p>
        <p v-else-if="!results.length" class="text-sm text-mango-ink/50">Choose one or more images to begin.</p>

        <template v-if="results.length">
          <p class="mb-4 text-sm">
            Total: <strong>{{ kb(totals.from) }}</strong> to <strong>{{ kb(totals.to) }}</strong>
            <span class="font-semibold text-green-700">({{ totals.pct }}% smaller)</span>
          </p>
          <ul class="divide-y divide-mango-sky rounded-2xl border border-mango-sky">
            <li v-for="r in results" :key="r.name" class="flex flex-wrap items-center gap-4 p-4">
              <img v-if="r.url" :src="r.url" alt="" class="h-14 w-14 rounded-lg border border-mango-sky object-cover" />
              <div class="min-w-0 flex-1 text-sm">
                <p class="truncate font-medium">{{ r.name }}</p>
                <p v-if="r.error" class="text-mango-red">Could not process this file.</p>
                <p v-else class="text-mango-ink/60">
                  {{ kb(r.from) }} to {{ kb(r.to) }} · {{ r.w }} x {{ r.h }}
                  <span v-if="r.to >= r.from" class="text-mango-red"> · already well optimized</span>
                  <span v-if="r.fellBack" class="text-mango-red"> · your browser can't make this format, so PNG was used</span>
                </p>
              </div>
              <a v-if="r.url" :href="r.url" :download="r.name" class="btn btn-ghost !px-4 !py-2">Download</a>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </ToolShell>
</template>

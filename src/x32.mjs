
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

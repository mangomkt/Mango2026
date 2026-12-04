
import { ref, computed, watch, onMounted } from 'vue'
import QRCode from 'qrcode'
import ToolShell from '../../components/ToolShell.vue'
import { normalizeHex, contrastRatio } from '../../utils/color'

const mode = ref('url') // url | text | wifi
const url = ref('https://mangomkt.com')
const text = ref('')
const wifi = ref({ ssid: '', password: '', security: 'WPA', hidden: false })
const size = ref(512)
const level = ref('M')
const fg = ref('#14202B')
const bg = ref('#FFFFFF')

const png = ref('')
const error = ref('')

const escapeWifi = (s) => String(s).replace(/([\\;,:"])/g, '\\$1')

const payload = computed(() => {
  if (mode.value === 'url') return url.value.trim()
  if (mode.value === 'text') return text.value
  const w = wifi.value
  if (!w.ssid) return ''
  const pass = w.security === 'nopass' ? '' : escapeWifi(w.password)
  return `WIFI:T:${w.security};S:${escapeWifi(w.ssid)};P:${pass};H:${w.hidden};;`
})

const opts = () => ({
  width: Number(size.value),
  margin: 2,
  errorCorrectionLevel: level.value,
  color: { dark: normalizeHex(fg.value) || '#000000', light: normalizeHex(bg.value) || '#FFFFFF' }
})

// Scanners work best with a DARK code on a LIGHT background and strong contrast
const lowContrast = computed(() => {
  const a = normalizeHex(fg.value)
  const b = normalizeHex(bg.value)
  if (!a || !b) return true
  const inverted = contrastRatio(a, '#000000') < contrastRatio(b, '#000000')
  return inverted || contrastRatio(a, b) < 4
})

async function render() {
  error.value = ''
  if (!payload.value) {
    png.value = ''
    return
  }
  try {
    png.value = await QRCode.toDataURL(payload.value, opts())
  } catch (e) {
    png.value = ''
    error.value = 'That is too much data for a QR code. Try something shorter or a lower error correction level.'
  }
}

watch([payload, size, level, fg, bg], render)
onMounted(render)

function save(href, name) {
  const a = document.createElement('a')
  a.href = href
  a.download = name
  a.click()
}
function downloadPng() {
  save(png.value, 'mango-qr.png')
}
async function downloadSvg() {
  const svg = await QRCode.toString(payload.value, { ...opts(), type: 'svg' })
  const href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  save(href, 'mango-qr.svg')
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

const input = 'mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none'

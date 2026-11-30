<script setup>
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
</script>

<template>
  <ToolShell
    title="QR Code Generator"
    intro="Create QR codes for links, plain text or Wi-Fi. Download as PNG for the web or SVG for print."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-5">
        <div class="flex gap-2" role="tablist">
          <button
            v-for="m in [['url', 'Link'], ['text', 'Text'], ['wifi', 'Wi-Fi']]"
            :key="m[0]"
            role="tab"
            :aria-selected="mode === m[0]"
            class="btn !py-2"
            :class="mode === m[0] ? 'btn-primary' : 'btn-ghost'"
            @click="mode = m[0]"
          >
            {{ m[1] }}
          </button>
        </div>

        <label v-if="mode === 'url'" class="block">
          <span class="text-sm font-medium text-mango-navy">Web address</span>
          <input v-model="url" type="url" placeholder="https://example.com" :class="input" />
        </label>
        <label v-if="mode === 'text'" class="block">
          <span class="text-sm font-medium text-mango-navy">Text</span>
          <textarea v-model="text" rows="4" :class="input" />
        </label>
        <div v-if="mode === 'wifi'" class="space-y-4">
          <label class="block">
            <span class="text-sm font-medium text-mango-navy">Network name (SSID)</span>
            <input v-model="wifi.ssid" :class="input" />
          </label>
          <label class="block">
            <span class="text-sm font-medium text-mango-navy">Security</span>
            <select v-model="wifi.security" :class="input">
              <option value="WPA">WPA/WPA2/WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No password</option>
            </select>
          </label>
          <label v-if="wifi.security !== 'nopass'" class="block">
            <span class="text-sm font-medium text-mango-navy">Password</span>
            <input v-model="wifi.password" :class="input" autocomplete="off" />
          </label>
          <label class="flex items-center gap-2 text-sm">
            <input v-model="wifi.hidden" type="checkbox" /> Hidden network
          </label>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <label class="block text-sm font-medium text-mango-navy">
            Code color
            <input v-model="fg" type="color" class="mt-1 h-11 w-full cursor-pointer rounded-lg border border-mango-sky bg-white p-1" />
          </label>
          <label class="block text-sm font-medium text-mango-navy">
            Background
            <input v-model="bg" type="color" class="mt-1 h-11 w-full cursor-pointer rounded-lg border border-mango-sky bg-white p-1" />
          </label>
          <label class="block text-sm font-medium text-mango-navy">
            Size
            <select v-model="size" :class="input">
              <option :value="256">256 px</option>
              <option :value="512">512 px</option>
              <option :value="1024">1024 px</option>
              <option :value="2048">2048 px (print)</option>
            </select>
          </label>
          <label class="block text-sm font-medium text-mango-navy">
            Error correction
            <select v-model="level" :class="input">
              <option value="L">Low</option>
              <option value="M">Medium</option>
              <option value="Q">Quartile</option>
              <option value="H">High</option>
            </select>
          </label>
        </div>
        <p v-if="lowContrast" class="rounded-xl bg-mango-yellow/30 p-3 text-sm" role="status">
          Tip: scanners work best with a dark code on a light background and strong contrast.
        </p>
      </div>

      <div class="flex flex-col items-center gap-5">
        <div class="flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl border border-mango-sky bg-white p-4">
          <img v-if="png" :src="png" alt="Generated QR code" class="h-full w-full object-contain" />
          <p v-else class="text-center text-sm text-mango-ink/50">Enter something to generate a code.</p>
        </div>
        <p v-if="error" role="alert" class="text-sm text-mango-red">{{ error }}</p>
        <div class="flex gap-3">
          <button class="btn btn-primary" :disabled="!png" @click="downloadPng">Download PNG</button>
          <button class="btn btn-ghost" :disabled="!png" @click="downloadSvg">Download SVG</button>
        </div>
      </div>
    </div>
  </ToolShell>
</template>

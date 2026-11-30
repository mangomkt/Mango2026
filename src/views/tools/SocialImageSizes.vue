<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

// Common recommended sizes. Platforms change these, so verify before a big campaign.
const presets = [
  { id: 'og', platform: 'Link previews (Open Graph)', name: 'Share image', w: 1200, h: 630 },
  { id: 'fb-post', platform: 'Facebook', name: 'Shared link image', w: 1200, h: 630 },
  { id: 'fb-cover', platform: 'Facebook', name: 'Page cover', w: 1640, h: 624 },
  { id: 'ig-sq', platform: 'Instagram', name: 'Square post', w: 1080, h: 1080 },
  { id: 'ig-pt', platform: 'Instagram', name: 'Portrait post', w: 1080, h: 1350 },
  { id: 'ig-story', platform: 'Instagram', name: 'Story / Reel', w: 1080, h: 1920 },
  { id: 'x-post', platform: 'X (Twitter)', name: 'Post image', w: 1600, h: 900 },
  { id: 'x-header', platform: 'X (Twitter)', name: 'Header', w: 1500, h: 500 },
  { id: 'li-post', platform: 'LinkedIn', name: 'Shared link image', w: 1200, h: 627 },
  { id: 'li-banner', platform: 'LinkedIn', name: 'Company banner', w: 1128, h: 191 },
  { id: 'yt-thumb', platform: 'YouTube', name: 'Thumbnail', w: 1280, h: 720 },
  { id: 'yt-banner', platform: 'YouTube', name: 'Channel banner', w: 2560, h: 1440 },
  { id: 'pin', platform: 'Pinterest', name: 'Standard pin', w: 1000, h: 1500 },
  { id: 'avatar', platform: 'Profile photos', name: 'Square avatar', w: 400, h: 400 },
  { id: 'email', platform: 'Email', name: 'Header image (2x for retina)', w: 1200, h: 400 }
]

const selectedId = ref('og')
const selected = computed(() => presets.find((p) => p.id === selectedId.value))
const img = ref(null)
const error = ref('')
const type = ref('image/jpeg')
const filter = ref('')

const shown = computed(() => {
  const q = filter.value.trim().toLowerCase()
  return presets.filter((p) => !q || (p.platform + ' ' + p.name).toLowerCase().includes(q))
})

// Center-crop ("cover") to the exact size
const result = computed(() => {
  if (!img.value) return ''
  const { w, h } = selected.value
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  const scale = Math.max(w / img.value.naturalWidth, h / img.value.naturalHeight)
  const sw = w / scale
  const sh = h / scale
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img.value, (img.value.naturalWidth - sw) / 2, (img.value.naturalHeight - sh) / 2, sw, sh, 0, 0, w, h)
  return c.toDataURL(type.value, 0.92)
})

function onFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  error.value = ''
  const reader = new FileReader()
  reader.onload = () => {
    const i = new Image()
    i.onload = () => (i.naturalWidth ? (img.value = i) : (error.value = 'That image has no size. Try a PNG or JPG.'))
    i.onerror = () => (error.value = 'That file could not be read as an image.')
    i.src = reader.result
  }
  reader.readAsDataURL(file)
}
const fileName = computed(() => `${selected.value.id}-${selected.value.w}x${selected.value.h}.${type.value === 'image/png' ? 'png' : 'jpg'}`)
</script>

<template>
  <ToolShell
    title="Social Image Sizes"
    intro="A quick reference for common image sizes, plus a tool that crops and resizes your picture to the exact size."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div>
        <label class="block">
          <span class="sr-only">Filter sizes</span>
          <input v-model="filter" type="search" placeholder="Filter by platform…" class="field" />
        </label>
        <ul class="mt-4 divide-y divide-mango-sky rounded-2xl border border-mango-sky" role="radiogroup" aria-label="Image size presets">
          <li v-for="p in shown" :key="p.id">
            <button
              role="radio"
              :aria-checked="selectedId === p.id"
              class="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition hover:bg-mango-sky/30"
              :class="selectedId === p.id ? 'bg-mango-sky/50' : ''"
              @click="selectedId = p.id"
            >
              <span><strong>{{ p.platform }}</strong> <span class="text-mango-ink/70">{{ p.name }}</span></span>
              <span class="font-mono text-xs text-mango-navy">{{ p.w }} x {{ p.h }}</span>
            </button>
          </li>
        </ul>
        <p class="mt-3 text-xs text-mango-ink/60">Platforms change their specs now and then. Check before a big campaign.</p>
      </div>

      <div class="space-y-4">
        <p class="text-sm">Selected: <strong>{{ selected.platform }} {{ selected.name }}</strong> ({{ selected.w }} x {{ selected.h }})</p>
        <div class="flex flex-wrap items-center gap-3">
          <label class="btn btn-primary cursor-pointer">
            Choose a picture
            <input type="file" accept="image/*" class="sr-only" @change="onFile" />
          </label>
          <select v-model="type" class="rounded-xl border border-mango-sky px-3 py-2 text-sm" aria-label="Output format">
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
          </select>
        </div>
        <p v-if="error" role="alert" class="text-sm text-mango-red">{{ error }}</p>
        <div v-if="result">
          <img :src="result" :alt="'Cropped preview at ' + selected.w + ' by ' + selected.h" class="max-h-96 w-auto max-w-full rounded-2xl border border-mango-sky" />
          <a :href="result" :download="fileName" class="btn btn-primary mt-4">Download {{ fileName }}</a>
          <p class="mt-2 text-xs text-mango-ink/60">Cropped from the center. Keep important content away from the edges.</p>
        </div>
        <p v-else class="text-sm text-mango-ink/50">Choose a picture to crop it to the selected size.</p>
      </div>
    </div>
  </ToolShell>
</template>

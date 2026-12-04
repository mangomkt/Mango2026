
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

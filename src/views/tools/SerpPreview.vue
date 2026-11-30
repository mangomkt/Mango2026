<script setup>
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const title = ref('Mango Marketing | Websites, SEO, ADA Compliance and Email')
const description = ref(
  'Mango Marketing builds fast websites and helps you get found with SEO, ADA compliance and email marketing. Try our free tools.'
)
const url = ref('https://mangomkt.com')

const ctx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null
function px(text, font) {
  if (!ctx) return text.length * 9
  ctx.font = font
  return ctx.measureText(text).width
}

// Google truncates by pixel width (~600px titles) and roughly 155-160 characters
const TITLE_PX = 600
const titlePx = computed(() => Math.round(px(title.value, '20px Arial')))
const titleOk = computed(() => titlePx.value <= TITLE_PX)
const descOk = computed(() => description.value.length <= 155)

function truncate(text, max) {
  return text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text
}
const shownTitle = computed(() => {
  if (titleOk.value) return title.value
  let t = title.value
  while (t.length > 1 && px(t + '…', '20px Arial') > TITLE_PX) t = t.slice(0, -1)
  return t.trimEnd() + '…'
})
const shownDesc = computed(() => truncate(description.value, 155))
const host = computed(() => {
  try {
    const u = new URL(/^https?:\/\//i.test(url.value) ? url.value : 'https://' + url.value)
    return u.hostname + (u.pathname !== '/' ? ' › ' + u.pathname.split('/').filter(Boolean).join(' › ') : '')
  } catch {
    return url.value
  }
})

const input = 'mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none'
</script>

<template>
  <ToolShell
    title="Google Snippet Preview"
    intro="See how your page title and meta description may look in Google, and whether they are likely to get cut off."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-5">
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Page title</span>
          <input v-model="title" :class="input" />
          <span class="mt-1 block text-xs" :class="titleOk ? 'text-green-700' : 'text-mango-red'">
            {{ title.length }} characters, about {{ titlePx }} of {{ TITLE_PX }} px {{ titleOk ? '(fits)' : '(will be cut off)' }}
          </span>
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Meta description</span>
          <textarea v-model="description" rows="4" :class="input" />
          <span class="mt-1 block text-xs" :class="descOk ? 'text-green-700' : 'text-mango-red'">
            {{ description.length }} of about 155 characters {{ descOk ? '(fits)' : '(will be cut off)' }}
          </span>
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Page URL</span>
          <input v-model="url" :class="input" />
        </label>
      </div>

      <div>
        <h2 class="text-sm font-medium text-mango-navy">Preview</h2>
        <div class="mt-2 rounded-2xl border border-mango-sky bg-white p-6" style="font-family: Arial, sans-serif">
          <p class="text-sm text-[#202124]">{{ host }}</p>
          <p class="mt-1 text-[20px] leading-snug text-[#1a0dab]">{{ shownTitle }}</p>
          <p class="mt-1 text-sm leading-snug text-[#4d5156]">{{ shownDesc }}</p>
        </div>
        <p class="mt-4 text-xs text-mango-ink/60">
          An estimate only. Google may rewrite titles and descriptions, and its limits change.
        </p>
      </div>
    </div>
  </ToolShell>
</template>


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

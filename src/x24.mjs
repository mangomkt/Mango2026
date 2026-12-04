
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const html = ref(
  '<img src="/team.jpg">\n<img src="/logo.png" alt="Mango Marketing logo">\n<img src="/divider.png" alt="">\n<img src="/IMG_2041.jpg" alt="IMG_2041.jpg">'
)

function judge(el) {
  if (!el.hasAttribute('alt')) {
    return { level: 'error', note: 'Missing alt attribute. Screen readers may read the file name instead.' }
  }
  const alt = el.getAttribute('alt').trim()
  if (alt === '' && el.getAttribute('alt') === '') {
    return { level: 'info', note: 'Empty alt: treated as decorative. Fine for spacers and ornaments, wrong for meaningful images.' }
  }
  if (!alt) return { level: 'info', note: 'Alt text is only spaces. Use alt="" for decorative images.' }
  if (/\.(jpe?g|png|gif|webp|svg|avif)$/i.test(alt) || /^(img|image|photo|picture|dsc|screenshot|untitled)[-_ ]?\d*$/i.test(alt)) {
    return { level: 'warn', note: 'Looks like a file name or placeholder. Describe what the image shows or why it is there.' }
  }
  if (/^(image|photo|picture|graphic|icon) of\b/i.test(alt)) {
    return { level: 'warn', note: 'Screen readers already announce "image". Start with the description itself.' }
  }
  if (alt.length > 125) {
    return { level: 'warn', note: `Long alt text (${alt.length} characters). Aim for 125 or fewer and put detail in the page text.` }
  }
  return { level: 'ok', note: 'Looks good.' }
}

const results = computed(() => {
  if (!html.value.trim()) return []
  const doc = new DOMParser().parseFromString(html.value, 'text/html')
  return [...doc.querySelectorAll('img, input[type="image"], area')].map((el, i) => ({
    id: i,
    tag: el.tagName.toLowerCase(),
    src: el.getAttribute('src') || el.getAttribute('href') || '(no source)',
    alt: el.getAttribute('alt'),
    ...judge(el)
  }))
})

const count = (l) => results.value.filter((r) => r.level === l).length
const styles = {
  error: 'bg-red-100 text-red-800',
  warn: 'bg-mango-yellow/40 text-mango-ink',
  info: 'bg-mango-sky text-mango-navy',
  ok: 'bg-green-100 text-green-800'
}
const labels = { error: 'Fix', warn: 'Review', info: 'Check', ok: 'Pass' }

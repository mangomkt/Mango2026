
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const html = ref(
  '<h1>Mango Marketing</h1>\n<h2>Services</h2>\n<h4>Websites</h4>\n<h2>Free tools</h2>\n<h1>Contact</h1>'
)

const headings = computed(() => {
  if (!html.value.trim()) return []
  const doc = new DOMParser().parseFromString(html.value, 'text/html')
  return [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')].map((el, i) => {
    const level = /^h[1-6]$/i.test(el.tagName)
      ? Number(el.tagName[1])
      : Math.min(6, Math.max(1, parseInt(el.getAttribute('aria-level'), 10) || 2))
    return { id: i, level, text: el.textContent.replace(/\s+/g, ' ').trim() }
  })
})

const issues = computed(() => {
  const h = headings.value
  const out = []
  if (!h.length) return out
  const h1s = h.filter((x) => x.level === 1)
  if (!h1s.length) out.push({ level: 'error', text: 'No H1 found. Every page should have one main heading.' })
  if (h1s.length > 1) out.push({ level: 'warn', text: `${h1s.length} H1 headings found. Most pages should have exactly one.` })
  if (h[0].level !== 1) out.push({ level: 'warn', text: `The first heading is an H${h[0].level}. Start with the H1.` })
  h.forEach((x, i) => {
    if (!x.text) out.push({ level: 'error', text: `Empty H${x.level} (heading #${i + 1}). Screen readers announce it with no text.` })
    if (i > 0 && x.level > h[i - 1].level + 1) {
      out.push({
        level: 'warn',
        text: `Skipped level: H${h[i - 1].level} is followed by H${x.level} ("${x.text.slice(0, 40)}"). Do not skip levels.`
      })
    }
  })
  return out
})

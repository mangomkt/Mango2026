
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import { findSpam, highlightSegments } from '../../data/spamWords'

const text = ref('')

const hits = computed(() => findSpam(text.value))
const segments = computed(() => highlightSegments(text.value, hits.value))

const report = computed(() => {
  const t = text.value
  const words = t.match(/[\p{L}\p{N}'’-]+/gu) || []
  if (!words.length) return null
  const caps = words.filter((w) => w.length >= 4 && w === w.toUpperCase() && /\p{L}/u.test(w)).length
  const bangs = (t.match(/!/g) || []).length
  const links = (t.match(/https?:\/\/\S+/gi) || []).length
  const generic = /click here|read more|learn more/i.test(t)
  const unsub = /unsubscribe|opt[- ]?out/i.test(t)

  const issues = []
  let points = 0
  const spamTotal = hits.value.reduce((n, h) => n + h.count, 0)
  if (spamTotal) {
    points += Math.min(40, spamTotal * 8)
    issues.push({ type: 'bad', text: `${spamTotal} spam-trigger phrase(s) found. See highlights above.` })
  }
  if (caps) {
    points += Math.min(15, caps * 5)
    issues.push({ type: 'warn', text: `${caps} word(s) in ALL CAPS.` })
  }
  if (bangs > 2) {
    points += Math.min(15, bangs * 3)
    issues.push({ type: 'warn', text: `${bangs} exclamation marks. Keep it to one or two.` })
  }
  if (links > 5) {
    points += 10
    issues.push({ type: 'warn', text: `${links} links. Too many links can look like spam.` })
  }
  if (generic) {
    points += 5
    issues.push({ type: 'info', text: 'Generic link text like "click here" is poor for accessibility and engagement. Describe the destination.' })
  }
  if (!unsub) {
    points += 15
    issues.push({ type: 'bad', text: 'No unsubscribe wording found. Marketing email must include an unsubscribe option (CAN-SPAM, CASL and GDPR).' })
  }
  if (words.length < 25) {
    points += 5
    issues.push({ type: 'info', text: 'Very short emails with a link can look suspicious. Add some real content.' })
  }
  const risk = points >= 40 ? 'High' : points >= 15 ? 'Medium' : 'Low'
  return { issues, risk, words: words.length }
})

const noteStyle = {
  bad: 'bg-red-100 text-red-800',
  warn: 'bg-mango-yellow/40',
  info: 'bg-mango-sky text-mango-navy'
}
const riskStyle = { High: 'text-mango-red', Medium: 'text-mango-ink', Low: 'text-green-700' }

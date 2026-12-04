
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import { findSpam } from '../../data/spamWords'

const subject = ref('Your free tools are ready: 4 ways to grow online')
const preview = ref('See what Mango Marketing can do for your website, SEO and email campaigns.')

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

const analysis = computed(() => {
  const s = subject.value.trim()
  const notes = []
  let score = s ? 100 : 0
  if (!s) return { score, notes, label: '' }
  const len = s.length

  if (len < 20) {
    score -= 10
    notes.push({ type: 'warn', text: `Short (${len} characters). Very short subjects often feel vague. 30 to 50 is a good range.` })
  } else if (len > 70) {
    score -= 25
    notes.push({ type: 'bad', text: `Long (${len} characters). Most of it will be cut off on phones and many desktop inboxes.` })
  } else if (len > 60) {
    score -= 15
    notes.push({ type: 'warn', text: `A bit long (${len} characters). Put the key words in the first 40.` })
  } else {
    notes.push({ type: 'good', text: `Good length (${len} characters).` })
  }

  const spam = findSpam(s)
  if (spam.length) {
    score -= Math.min(30, spam.length * 10)
    notes.push({ type: 'bad', text: `Spam-trigger words: ${spam.map((h) => '"' + h.word + '"').join(', ')}.` })
  }

  const caps = (s.match(/\b[A-Z]{4,}\b/g) || []).length
  if (caps) {
    score -= Math.min(20, caps * 10)
    notes.push({ type: 'bad', text: `${caps} word(s) in ALL CAPS. This reads as shouting and can trigger filters.` })
  }
  if ((s.match(/!/g) || []).length > 1) {
    score -= 10
    notes.push({ type: 'warn', text: 'Multiple exclamation marks. Use one at most.' })
  }
  if (/\?{2,}|[!?]{3,}/.test(s)) {
    score -= 5
    notes.push({ type: 'warn', text: 'Repeated punctuation looks spammy.' })
  }
  if (/^(re|fwd?):/i.test(s)) {
    score -= 15
    notes.push({ type: 'bad', text: 'Fake "Re:" or "Fwd:" prefixes are deceptive and hurt trust.' })
  }
  if (/\d/.test(s)) notes.push({ type: 'good', text: 'Contains a number, which tends to stand out in an inbox.' })
  if (/\{\{.*?\}\}|\[first.?name\]|\*\|.*?\|\*/i.test(s)) notes.push({ type: 'good', text: 'Uses a personalization tag.' })
  if (/\p{Extended_Pictographic}/u.test(s)) notes.push({ type: 'info', text: 'Emoji can lift attention, but test it and keep it to one.' })

  score = Math.max(0, Math.min(100, score))
  const label = score >= 85 ? 'Strong' : score >= 65 ? 'Decent' : score >= 40 ? 'Needs work' : 'Risky'
  return { score, notes, label }
})

const noteStyle = {
  good: 'bg-green-100 text-green-800',
  warn: 'bg-mango-yellow/40',
  bad: 'bg-red-100 text-red-800',
  info: 'bg-mango-sky text-mango-navy'
}

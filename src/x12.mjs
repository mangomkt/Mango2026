// Common phrases that tend to raise spam-filter and reader suspicion.
// No list is definitive: filters weigh sender reputation, authentication and content together.
export const spamWords = [
  'free', 'act now', 'limited time', 'urgent', 'click here', 'buy now', 'order now', 'winner',
  'congratulations', 'cash', 'earn money', 'make money', 'extra income', 'no obligation', 'risk-free',
  'risk free', 'guarantee', 'guaranteed', '100%', 'double your', 'cheap', 'lowest price', 'save big',
  'apply now', 'call now', 'once in a lifetime', 'special promotion', 'no cost', 'credit card',
  'miracle', 'bonus', 'prize', 'dear friend', 'this is not spam', "you've been selected",
  'no strings attached', 'while supplies last', 'don\'t delete', 'increase sales', 'online pharmacy',
  'work from home', 'million dollars', 'be your own boss', 'act immediately', 'final notice',
  'what are you waiting for', 'instant', 'exclusive deal', 'best price'
]

const wordLike = (w) => /^[a-z0-9 ]+$/.test(w)
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export function findSpam(text) {
  const lower = String(text).toLowerCase()
  const hits = []
  for (const w of spamWords) {
    const needle = w.toLowerCase()
    let count = 0
    if (wordLike(needle)) {
      const re = new RegExp('\\b' + needle.replace(/ /g, '\\s+') + '\\b', 'g')
      count = (lower.match(re) || []).length
    } else {
      let i = 0
      while ((i = lower.indexOf(needle, i)) !== -1) {
        count++
        i += needle.length
      }
    }
    if (count) hits.push({ word: w, count })
  }
  return hits
}

// Splits text into plain and matched segments for safe highlighting (no v-html needed)
export function highlightSegments(text, hits) {
  if (!hits.length) return text ? [{ t: text, m: false }] : []
  const parts = hits.map((h) => {
    const n = h.word.toLowerCase()
    return wordLike(n) ? '\\b' + n.replace(/ /g, '\\s+') + '\\b' : escRe(n)
  })
  const re = new RegExp('(' + parts.join('|') + ')', 'gi')
  return text
    .split(re)
    .map((t, i) => ({ t, m: i % 2 === 1 }))
    .filter((s) => s.t)
}

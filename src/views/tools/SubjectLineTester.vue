<script setup>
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
</script>

<template>
  <ToolShell
    title="Email Subject Line Tester"
    intro="Score your subject line, spot spam triggers and see how it will look in an inbox on phones and desktops."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Subject line
          <input v-model="subject" class="field mt-1" />
        </label>
        <label class="lbl">Preview text <span class="hint">(optional)</span>
          <input v-model="preview" class="field mt-1" />
        </label>

        <div v-if="subject.trim()" class="flex items-end gap-4 pt-2">
          <p class="font-display text-6xl text-mango-navy">{{ analysis.score }}</p>
          <p class="pb-2 text-mango-ink/60">out of 100<br /><strong class="text-mango-navy">{{ analysis.label }}</strong></p>
        </div>
        <ul class="space-y-2">
          <li v-for="(n, i) in analysis.notes" :key="i" class="rounded-xl p-3 text-sm" :class="noteStyle[n.type]">
            {{ n.text }}
          </li>
        </ul>
      </div>

      <div class="space-y-6">
        <div>
          <h2 class="text-sm font-medium text-mango-navy">Phone inbox</h2>
          <div class="mt-2 max-w-xs rounded-2xl border border-mango-sky p-4">
            <p class="text-sm font-semibold">Mango Marketing</p>
            <p class="text-sm font-medium">{{ clip(subject, 40) || '(no subject)' }}</p>
            <p class="text-sm text-mango-ink/60">{{ clip(preview, 90) }}</p>
          </div>
        </div>
        <div>
          <h2 class="text-sm font-medium text-mango-navy">Desktop inbox</h2>
          <div class="mt-2 rounded-2xl border border-mango-sky p-4 text-sm">
            <p class="truncate">
              <span class="font-semibold">Mango Marketing</span>
              <span class="mx-2 font-medium">{{ clip(subject, 70) || '(no subject)' }}</span>
              <span class="text-mango-ink/50">{{ clip(preview, 100) }}</span>
            </p>
          </div>
        </div>
        <p class="text-xs text-mango-ink/60">
          Scores are rules of thumb, not guarantees. The best test is an A/B split on your own list.
        </p>
      </div>
    </div>
  </ToolShell>
</template>

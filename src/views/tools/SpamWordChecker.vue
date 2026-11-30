<script setup>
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
</script>

<template>
  <ToolShell
    title="Email Spam Word Checker"
    intro="Paste your email copy to flag words and habits that can land you in the spam folder, before you hit send."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <label class="lbl">Email copy
        <textarea v-model="text" rows="16" class="field mt-1" placeholder="Paste your email text here…" />
      </label>

      <div class="space-y-5">
        <template v-if="report">
          <p class="text-sm text-mango-ink/60">
            Spam risk
            <strong class="ml-1 font-display text-3xl" :class="riskStyle[report.risk]">{{ report.risk }}</strong>
          </p>

          <div>
            <h2 class="text-sm font-medium text-mango-navy">Your text with flagged phrases</h2>
            <p class="mt-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-2xl border border-mango-sky p-4 text-sm">
              <template v-for="(s, i) in segments" :key="i"><mark v-if="s.m" class="rounded bg-mango-yellow px-0.5">{{ s.t }}</mark><template v-else>{{ s.t }}</template></template>
            </p>
          </div>

          <ul class="space-y-2">
            <li v-for="(n, i) in report.issues" :key="i" class="rounded-xl p-3 text-sm" :class="noteStyle[n.type]">{{ n.text }}</li>
            <li v-if="!report.issues.length" class="rounded-xl bg-green-100 p-3 text-sm text-green-800">
              No common problems found.
            </li>
          </ul>
        </template>
        <p v-else class="text-sm text-mango-ink/50">Results appear here once you paste some text.</p>
        <p class="text-xs text-mango-ink/60">
          Spam filters mostly judge your sender reputation and authentication (SPF, DKIM, DMARC). Content is only part of it.
          <RouterLink to="/tools/email-auth" class="font-semibold underline">Set up authentication.</RouterLink>
        </p>
      </div>
    </div>
  </ToolShell>
</template>

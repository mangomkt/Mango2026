<script setup>
import { reactive, computed, ref } from 'vue'
import ToolShell from '../../components/ToolShell.vue'

const f = reactive({
  url: 'https://mangomkt.com',
  source: '',
  medium: '',
  campaign: '',
  term: '',
  content: ''
})
const copied = ref(false)

const mediums = ['email', 'cpc', 'social', 'organic', 'referral', 'display', 'affiliate', 'qr']

const clean = (s) => s.trim().toLowerCase().replace(/\s+/g, '_')

const result = computed(() => {
  let u
  try {
    u = new URL(/^https?:\/\//i.test(f.url.trim()) ? f.url.trim() : 'https://' + f.url.trim())
  } catch {
    return { error: 'Enter a valid web address.' }
  }
  if (!f.url.trim()) return { error: 'Enter a valid web address.' }
  if (!f.source || !f.medium || !f.campaign) {
    return { error: 'Source, medium and campaign are required.' }
  }
  const map = { utm_source: f.source, utm_medium: f.medium, utm_campaign: f.campaign, utm_term: f.term, utm_content: f.content }
  for (const [k, v] of Object.entries(map)) if (v.trim()) u.searchParams.set(k, clean(v))
  return { link: u.toString() }
})

async function copy() {
  try {
    await navigator.clipboard.writeText(result.value.link)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    /* clipboard unavailable: user can select the text manually */
  }
}

const input = 'mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none'
</script>

<template>
  <ToolShell
    title="UTM Link Builder"
    intro="Add campaign tags to your links so Google Analytics shows which email, ad or post sent the visitor."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Website URL *</span>
          <input v-model="f.url" :class="input" placeholder="https://example.com/landing-page" />
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Campaign source * <span class="font-normal text-mango-ink/50">(newsletter, google, facebook)</span></span>
          <input v-model="f.source" :class="input" />
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Campaign medium *</span>
          <input v-model="f.medium" list="mediums" :class="input" />
          <datalist id="mediums"><option v-for="m in mediums" :key="m" :value="m" /></datalist>
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Campaign name * <span class="font-normal text-mango-ink/50">(spring_sale)</span></span>
          <input v-model="f.campaign" :class="input" />
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Campaign term <span class="font-normal text-mango-ink/50">(optional, paid keyword)</span></span>
          <input v-model="f.term" :class="input" />
        </label>
        <label class="block">
          <span class="text-sm font-medium text-mango-navy">Campaign content <span class="font-normal text-mango-ink/50">(optional, A/B variant)</span></span>
          <input v-model="f.content" :class="input" />
        </label>
      </div>

      <div>
        <h2 class="text-sm font-medium text-mango-navy">Your tagged link</h2>
        <div class="mt-2 break-all rounded-2xl border border-mango-sky bg-mango-sky/30 p-5 font-mono text-sm">
          <span v-if="result.link">{{ result.link }}</span>
          <span v-else class="text-mango-ink/50">{{ result.error }}</span>
        </div>
        <button class="btn btn-primary mt-4" :disabled="!result.link" @click="copy">
          {{ copied ? 'Copied!' : 'Copy link' }}
        </button>
        <p class="mt-6 text-sm text-mango-ink/60">
          Tip: keep names lowercase and consistent. Spaces become underscores so reports do not split into duplicates.
        </p>
      </div>
    </div>
  </ToolShell>
</template>

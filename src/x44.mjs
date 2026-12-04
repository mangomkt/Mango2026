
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

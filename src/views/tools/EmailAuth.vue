<script setup>
import { ref, reactive, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const tab = ref('spf')
const domain = ref('example.com')

// SPF
const providers = [
  { key: 'google', label: 'Google Workspace', inc: 'include:_spf.google.com' },
  { key: 'm365', label: 'Microsoft 365', inc: 'include:spf.protection.outlook.com' },
  { key: 'mailchimp', label: 'Mailchimp', inc: 'include:servers.mcsv.net' },
  { key: 'sendgrid', label: 'SendGrid', inc: 'include:sendgrid.net' },
  { key: 'mailgun', label: 'Mailgun', inc: 'include:mailgun.org' },
  { key: 'ses', label: 'Amazon SES', inc: 'include:amazonses.com' },
  { key: 'cc', label: 'Constant Contact', inc: 'include:spf.constantcontact.com' }
]
const picked = ref(['google'])
const customSpf = ref('')
const spfPolicy = ref('~all')

const spfTerms = computed(() => [
  ...providers.filter((p) => picked.value.includes(p.key)).map((p) => p.inc),
  ...customSpf.value.split(/[\s,]+/).filter((t) => /^(include|ip4|ip6|a|mx):?/i.test(t))
])
const spf = computed(() => ['v=spf1', ...spfTerms.value, spfPolicy.value].join(' '))
const spfLookups = computed(() => spfTerms.value.filter((t) => /^(include|a|mx)/i.test(t)).length)

// DMARC
const dm = reactive({ p: 'none', sp: '', pct: 100, rua: '', ruf: '', adkim: 'r', aspf: 'r' })
const dmarc = computed(() => {
  const parts = ['v=DMARC1', `p=${dm.p}`]
  if (dm.sp) parts.push(`sp=${dm.sp}`)
  if (Number(dm.pct) !== 100) parts.push(`pct=${Math.min(100, Math.max(0, Number(dm.pct) || 0))}`)
  if (dm.rua.trim()) parts.push(`rua=mailto:${dm.rua.trim()}`)
  if (dm.ruf.trim()) parts.push(`ruf=mailto:${dm.ruf.trim()}`)
  parts.push(`adkim=${dm.adkim}`, `aspf=${dm.aspf}`)
  return parts.join('; ')
})

// DKIM (formats a key your email provider gave you)
const selector = ref('selector1')
const keyInput = ref('')
const dkimKey = computed(() =>
  keyInput.value
    .replace(/-----[A-Z ]+-----/g, '')
    .replace(/^\s*(v=DKIM1;?|k=rsa;?)\s*/gim, '')
    .replace(/^p=/i, '')
    .replace(/\s+/g, '')
)
const dkim = computed(() => (dkimKey.value ? `v=DKIM1; k=rsa; p=${dkimKey.value}` : ''))
const dkimChunks = computed(() => {
  const v = dkim.value
  if (v.length <= 255) return ''
  return v.match(/.{1,255}/g).map((c) => `"${c}"`).join(' ')
})

const d = computed(() => domain.value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '') || 'example.com')
</script>

<template>
  <ToolShell
    title="SPF, DKIM & DMARC Generator"
    intro="Email authentication helps your messages reach the inbox and protects your domain from spoofing. Build the DNS records here."
  >
    <label class="lbl max-w-sm">Your domain
      <input v-model="domain" class="field mt-1" placeholder="example.com" />
    </label>

    <div class="mt-6 flex gap-2" role="tablist">
      <button
        v-for="t in [['spf', 'SPF'], ['dkim', 'DKIM'], ['dmarc', 'DMARC']]"
        :key="t[0]"
        role="tab"
        :aria-selected="tab === t[0]"
        class="btn !py-2"
        :class="tab === t[0] ? 'btn-primary' : 'btn-ghost'"
        @click="tab = t[0]"
      >
        {{ t[1] }}
      </button>
    </div>

    <div class="mt-8 grid gap-10 lg:grid-cols-2">
      <!-- SPF -->
      <template v-if="tab === 'spf'">
        <div class="space-y-4">
          <p class="lbl">Who sends email for your domain?</p>
          <label v-for="p in providers" :key="p.key" class="flex items-center gap-2 text-sm">
            <input v-model="picked" type="checkbox" :value="p.key" /> {{ p.label }}
          </label>
          <label class="lbl">Other entries <span class="hint">(e.g. ip4:203.0.113.5, include:mail.example.net)</span>
            <input v-model="customSpf" class="field mt-1 font-mono text-sm" />
          </label>
          <label class="lbl">Unlisted senders
            <select v-model="spfPolicy" class="field mt-1">
              <option value="~all">Soft fail (~all), recommended to start</option>
              <option value="-all">Hard fail (-all), strictest</option>
              <option value="?all">Neutral (?all)</option>
            </select>
          </label>
        </div>
        <div class="space-y-4">
          <CodeBlock :text="spf" label="TXT record value" />
          <p class="text-sm text-mango-ink/70">Add as a <strong>TXT</strong> record on host <strong>@</strong> for {{ d }}. A domain can only have <strong>one</strong> SPF record, so merge it with any existing one.</p>
          <p v-if="spfLookups > 8" class="rounded-xl bg-red-100 p-3 text-sm text-red-800" role="alert">
            {{ spfLookups }} lookups. SPF allows a maximum of 10 DNS lookups in total (including nested ones), so this is risky.
          </p>
        </div>
      </template>

      <!-- DKIM -->
      <template v-else-if="tab === 'dkim'">
        <div class="space-y-4">
          <p class="text-sm text-mango-ink/70">
            Your email provider (Google, Microsoft, Mailchimp...) creates the DKIM key. Paste its public key here to format the DNS record correctly.
          </p>
          <label class="lbl">Selector <span class="hint">(given by your provider)</span>
            <input v-model="selector" class="field mt-1" />
          </label>
          <label class="lbl">Public key
            <textarea v-model="keyInput" rows="6" class="field mt-1 font-mono text-xs" placeholder="MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8A…" />
          </label>
        </div>
        <div class="space-y-4">
          <p class="text-sm">Host name: <strong class="break-all font-mono">{{ selector || 'selector' }}._domainkey.{{ d }}</strong></p>
          <CodeBlock :text="dkim" label="TXT record value" />
          <CodeBlock v-if="dkimChunks" :text="dkimChunks" label="Split into 255-character chunks (for DNS hosts that require it)" />
        </div>
      </template>

      <!-- DMARC -->
      <template v-else>
        <div class="space-y-4">
          <label class="lbl">Policy
            <select v-model="dm.p" class="field mt-1">
              <option value="none">none: monitor only (start here)</option>
              <option value="quarantine">quarantine: send failures to spam</option>
              <option value="reject">reject: block failures</option>
            </select>
          </label>
          <label class="lbl">Subdomain policy <span class="hint">(optional)</span>
            <select v-model="dm.sp" class="field mt-1">
              <option value="">Same as main policy</option>
              <option value="none">none</option>
              <option value="quarantine">quarantine</option>
              <option value="reject">reject</option>
            </select>
          </label>
          <label class="lbl">Apply to this % of messages
            <input v-model="dm.pct" type="number" min="0" max="100" class="field mt-1" />
          </label>
          <label class="lbl">Send reports to (email)
            <input v-model="dm.rua" type="email" class="field mt-1" placeholder="dmarc@example.com" />
          </label>
          <div class="grid grid-cols-2 gap-4">
            <label class="lbl">DKIM alignment
              <select v-model="dm.adkim" class="field mt-1">
                <option value="r">Relaxed</option>
                <option value="s">Strict</option>
              </select>
            </label>
            <label class="lbl">SPF alignment
              <select v-model="dm.aspf" class="field mt-1">
                <option value="r">Relaxed</option>
                <option value="s">Strict</option>
              </select>
            </label>
          </div>
        </div>
        <div class="space-y-4">
          <CodeBlock :text="dmarc" label="TXT record value" />
          <p class="text-sm text-mango-ink/70">Add as a <strong>TXT</strong> record on host <strong>_dmarc</strong> for {{ d }}.</p>
          <p class="rounded-xl bg-mango-yellow/30 p-3 text-sm">
            Start with <strong>none</strong> and read the reports for a few weeks. Move to quarantine, then reject, once all your legitimate senders pass.
          </p>
        </div>
      </template>
    </div>
  </ToolShell>
</template>

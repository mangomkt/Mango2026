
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

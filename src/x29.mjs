
import { reactive, computed, ref } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const f = reactive({
  name: 'Your Name',
  title: 'Job Title',
  company: 'Mango Marketing',
  phone: '',
  email: '',
  website: 'https://mangomkt.com',
  address: '',
  logo: '',
  linkedin: '',
  facebook: '',
  instagram: '',
  x: '',
  accent: '#D03F28'
})

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Only allow http(s) links and images, so pasted values cannot inject script URLs
const safeUrl = (u) => {
  const v = String(u || '').trim()
  if (!v) return ''
  const withScheme = /^https?:\/\//i.test(v) ? v : /^[\w.-]+\.[a-z]{2,}/i.test(v) ? 'https://' + v : ''
  return withScheme ? esc(withScheme) : ''
}
const accent = computed(() => (/^#[0-9a-f]{6}$/i.test(f.accent) ? f.accent : '#D03F28'))

const html = computed(() => {
  const a = accent.value
  const logo = safeUrl(f.logo)
  const site = safeUrl(f.website)
  const rows = []
  if (f.name) rows.push(`<div style="font-size:16px;font-weight:bold;color:#14202B;">${esc(f.name)}</div>`)
  const sub = [f.title, f.company].filter(Boolean).map(esc).join(' | ')
  if (sub) rows.push(`<div style="font-size:13px;color:#2C5071;margin-top:2px;">${sub}</div>`)
  const contact = []
  if (f.phone) contact.push(`<a href="tel:${esc(f.phone.replace(/[^\d+]/g, ''))}" style="color:#14202B;text-decoration:none;">${esc(f.phone)}</a>`)
  if (f.email && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(f.email)) contact.push(`<a href="mailto:${esc(f.email)}" style="color:#14202B;text-decoration:none;">${esc(f.email)}</a>`)
  if (site) contact.push(`<a href="${site}" style="color:${a};text-decoration:none;">${site.replace(/^https?:\/\//, '')}</a>`)
  if (contact.length) rows.push(`<div style="font-size:13px;margin-top:8px;">${contact.join(' &nbsp;|&nbsp; ')}</div>`)
  if (f.address) rows.push(`<div style="font-size:12px;color:#555;margin-top:4px;">${esc(f.address)}</div>`)
  const socials = [['LinkedIn', f.linkedin], ['Facebook', f.facebook], ['Instagram', f.instagram], ['X', f.x]]
    .map(([n, u]) => [n, safeUrl(u)])
    .filter(([, u]) => u)
    .map(([n, u]) => `<a href="${u}" style="color:${a};text-decoration:none;font-size:12px;font-weight:bold;">${n}</a>`)
  if (socials.length) rows.push(`<div style="margin-top:8px;">${socials.join(' &nbsp;&middot;&nbsp; ')}</div>`)

  const logoCell = logo
    ? `<td style="padding-right:16px;vertical-align:top;"><img src="${logo}" alt="${esc(f.company)}" width="80" style="display:block;border:0;max-width:80px;height:auto;"></td>`
    : ''
  const border = logo ? `border-left:3px solid ${a};padding-left:16px;` : ''
  return `<table cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,Helvetica,sans-serif;line-height:1.4;"><tr>${logoCell}<td style="vertical-align:top;${border}">${rows.join('')}</td></tr></table>`
})

const copied = ref(false)
async function copyRich() {
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([html.value], { type: 'text/html' }),
        'text/plain': new Blob([html.value], { type: 'text/plain' })
      })
    ])
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    /* Rich copy unsupported: select the preview and copy it by hand, or use the HTML below */
  }
}

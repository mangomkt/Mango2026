
import { reactive, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const f = reactive({
  org: '',
  site: '',
  email: '',
  phone: '',
  standard: 'WCAG 2.1 Level AA',
  status: 'partial',
  limits: '',
  days: 5,
  region: 'general'
})

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const laws = {
  general: '',
  us: 'This commitment supports our obligations under the Americans with Disabilities Act (ADA).',
  ontario: 'This commitment supports our obligations under the Accessibility for Ontarians with Disabilities Act (AODA).',
  canada: 'This commitment supports our obligations under the Accessible Canada Act and applicable provincial accessibility laws.',
  eu: 'This commitment supports our obligations under the European Accessibility Act and EN 301 549.'
}

const statusText = {
  full: 'is fully conformant with',
  partial: 'is partially conformant with',
  none: 'is working toward conformance with'
}

const out = computed(() => {
  const org = esc(f.org || '[Organization name]')
  const site = esc(f.site || '[website address]')
  const date = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
  const contact = [f.email && `email: <a href="mailto:${esc(f.email)}">${esc(f.email)}</a>`, f.phone && `phone: ${esc(f.phone)}`]
    .filter(Boolean)
    .join(' or ') || '[contact details]'
  const parts = [
    '<h1>Accessibility Statement</h1>',
    `<p>${org} is committed to making ${site} usable by everyone, including people with disabilities. We aim to meet ${esc(f.standard)}. ${esc(laws[f.region])}</p>`.replace(' </p>', '</p>'),
    '<h2>Conformance status</h2>',
    `<p>Based on our own review, this website ${statusText[f.status]} ${esc(f.standard)}.</p>`
  ]
  if (f.limits.trim()) {
    parts.push(
      '<h2>Known limitations</h2>',
      '<p>We are aware of the following issues and are working to fix them:</p>',
      '<ul>',
      ...f.limits.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => `  <li>${esc(l)}</li>`),
      '</ul>'
    )
  }
  parts.push(
    '<h2>Feedback and help</h2>',
    `<p>If you have trouble using any part of this website, or need information in another format, contact us by ${contact}. We will respond within ${Number(f.days) || 5} business days.</p>`,
    `<p>This statement was last updated on ${date}.</p>`
  )
  return parts.join('\n')
})

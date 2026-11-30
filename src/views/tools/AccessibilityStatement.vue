<script setup>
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
</script>

<template>
  <ToolShell
    title="Accessibility Statement Generator"
    intro="Publish a clear accessibility statement on your website. It shows your commitment and gives visitors a way to report problems."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Organization name
          <input v-model="f.org" class="field mt-1" />
        </label>
        <label class="lbl">Website address
          <input v-model="f.site" class="field mt-1" placeholder="example.com" />
        </label>
        <div class="grid grid-cols-2 gap-4">
          <label class="lbl">Contact email
            <input v-model="f.email" type="email" class="field mt-1" />
          </label>
          <label class="lbl">Contact phone <span class="hint">(optional)</span>
            <input v-model="f.phone" class="field mt-1" />
          </label>
          <label class="lbl">Standard
            <select v-model="f.standard" class="field mt-1">
              <option>WCAG 2.1 Level AA</option>
              <option>WCAG 2.2 Level AA</option>
              <option>WCAG 2.0 Level AA</option>
            </select>
          </label>
          <label class="lbl">Where you operate
            <select v-model="f.region" class="field mt-1">
              <option value="general">General</option>
              <option value="us">United States (ADA)</option>
              <option value="ontario">Ontario (AODA)</option>
              <option value="canada">Canada (federal)</option>
              <option value="eu">European Union</option>
            </select>
          </label>
          <label class="lbl">Current status
            <select v-model="f.status" class="field mt-1">
              <option value="full">Fully conformant</option>
              <option value="partial">Partially conformant</option>
              <option value="none">Working toward it</option>
            </select>
          </label>
          <label class="lbl">Reply within (business days)
            <input v-model="f.days" type="number" min="1" max="30" class="field mt-1" />
          </label>
        </div>
        <label class="lbl">Known limitations <span class="hint">(optional, one per line)</span>
          <textarea v-model="f.limits" rows="3" class="field mt-1" placeholder="Some older PDFs are not yet accessible" />
        </label>
        <p class="rounded-xl bg-mango-yellow/30 p-3 text-xs">
          This is a template, not legal advice. Only claim conformance you have actually tested.
          <RouterLink to="/services#ada" class="font-semibold underline">We can audit your site.</RouterLink>
        </p>
      </div>
      <CodeBlock :text="out" label="HTML for your statement page" filename="accessibility-statement.html" mime="text/html" />
    </div>
  </ToolShell>
</template>

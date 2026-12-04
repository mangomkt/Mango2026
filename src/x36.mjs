
import { ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const input = ref('/old-page /new-page\n/about-us https://example.com/about')
const code = ref('301')
const format = ref('apache')

const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const rules = computed(() =>
  input.value
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split(/\s+/))
    .filter((p) => p.length >= 2 && p[0].startsWith('/'))
    .map(([from, to]) => ({ from, to: /^(https?:)?\/\//i.test(to) || to.startsWith('/') ? to : '/' + to }))
)

const skipped = computed(() => {
  const total = input.value.split('\n').filter((l) => l.trim() && !l.trim().startsWith('#')).length
  return total - rules.value.length
})

const meta = {
  apache: { label: '.htaccess (Apache)', file: '.htaccess' },
  nginx: { label: 'Nginx', file: 'redirects.conf' },
  netlify: { label: 'Netlify / Cloudflare Pages (_redirects)', file: '_redirects' }
}

const out = computed(() => {
  const c = code.value
  return rules.value
    .map(({ from, to }) => {
      if (format.value === 'apache') return `RedirectMatch ${c} ^${reEsc(from)}/?$ ${to}`
      if (format.value === 'nginx') return `location = ${from} { return ${c} ${to}; }`
      return `${from} ${to} ${c}`
    })
    .join('\n')
})

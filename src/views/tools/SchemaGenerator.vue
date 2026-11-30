<script setup>
import { reactive, ref, computed } from 'vue'
import ToolShell from '../../components/ToolShell.vue'
import CodeBlock from '../../components/CodeBlock.vue'

const type = ref('LocalBusiness')
const d = reactive({})
const faq = ref([{ q: '', a: '' }])

const fieldDefs = {
  LocalBusiness: [
    ['name', 'Business name'], ['url', 'Website'], ['telephone', 'Phone'], ['email', 'Email'],
    ['streetAddress', 'Street address'], ['addressLocality', 'City'], ['addressRegion', 'Province / State'],
    ['postalCode', 'Postal code'], ['addressCountry', 'Country code (CA, US)'], ['image', 'Image URL'],
    ['priceRange', 'Price range ($, $$, $$$)'], ['openingHours', 'Hours (Mo-Fr 09:00-17:00)']
  ],
  Organization: [
    ['name', 'Organization name'], ['url', 'Website'], ['logo', 'Logo URL'], ['email', 'Email'],
    ['telephone', 'Phone'], ['sameAs', 'Social profile URLs (one per line)', 'textarea']
  ],
  Article: [
    ['headline', 'Headline'], ['url', 'Article URL'], ['image', 'Image URL'], ['author', 'Author name'],
    ['publisher', 'Publisher name'], ['datePublished', 'Date published (YYYY-MM-DD)']
  ],
  Product: [
    ['name', 'Product name'], ['description', 'Description', 'textarea'], ['image', 'Image URL'], ['sku', 'SKU'],
    ['brand', 'Brand'], ['price', 'Price'], ['priceCurrency', 'Currency (CAD, USD)'], ['url', 'Product URL']
  ],
  FAQPage: []
}

const builders = {
  LocalBusiness: () => ({
    '@type': 'LocalBusiness',
    name: d.name, url: d.url, telephone: d.telephone, email: d.email, image: d.image,
    priceRange: d.priceRange, openingHours: d.openingHours,
    address: {
      '@type': 'PostalAddress', streetAddress: d.streetAddress, addressLocality: d.addressLocality,
      addressRegion: d.addressRegion, postalCode: d.postalCode, addressCountry: d.addressCountry
    }
  }),
  Organization: () => ({
    '@type': 'Organization', name: d.name, url: d.url, logo: d.logo, email: d.email, telephone: d.telephone,
    sameAs: (d.sameAs || '').split('\n').map((s) => s.trim()).filter(Boolean)
  }),
  Article: () => ({
    '@type': 'Article', headline: d.headline, image: d.image, datePublished: d.datePublished,
    mainEntityOfPage: d.url,
    author: { '@type': 'Person', name: d.author },
    publisher: { '@type': 'Organization', name: d.publisher }
  }),
  Product: () => ({
    '@type': 'Product', name: d.name, description: d.description, image: d.image, sku: d.sku,
    brand: { '@type': 'Brand', name: d.brand },
    offers: {
      '@type': 'Offer', price: d.price, priceCurrency: d.priceCurrency, url: d.url,
      availability: d.price ? 'https://schema.org/InStock' : ''
    }
  }),
  FAQPage: () => ({
    '@type': 'FAQPage',
    mainEntity: faq.value
      .filter((i) => i.q.trim() && i.a.trim())
      .map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } }))
  })
}

// Remove empty values; drop objects that only contain @-keys
function prune(o) {
  if (Array.isArray(o)) {
    const a = o.map(prune).filter((v) => v !== undefined)
    return a.length ? a : undefined
  }
  if (o && typeof o === 'object') {
    const r = {}
    for (const [k, v] of Object.entries(o)) {
      const p = prune(v)
      if (p !== undefined) r[k] = p
    }
    return Object.keys(r).some((k) => !k.startsWith('@')) ? r : undefined
  }
  return o === '' || o == null ? undefined : o
}

const out = computed(() => {
  const data = prune({ '@context': 'https://schema.org', ...builders[type.value]() })
  if (!data) return ''
  return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2).replace(/</g, '\\u003c')}\n<\/script>`
})
</script>

<template>
  <ToolShell
    title="Schema Markup Generator"
    intro="Generate JSON-LD structured data so search engines understand your business, products and FAQs, and can show rich results."
  >
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="space-y-4">
        <label class="lbl">Type
          <select v-model="type" class="field mt-1">
            <option value="LocalBusiness">Local business</option>
            <option value="Organization">Organization</option>
            <option value="Article">Article</option>
            <option value="Product">Product</option>
            <option value="FAQPage">FAQ page</option>
          </select>
        </label>

        <template v-if="type !== 'FAQPage'">
          <label v-for="fd in fieldDefs[type]" :key="type + fd[0]" class="lbl">{{ fd[1] }}
            <textarea v-if="fd[2] === 'textarea'" v-model="d[fd[0]]" rows="3" class="field mt-1" />
            <input v-else v-model="d[fd[0]]" class="field mt-1" />
          </label>
        </template>

        <template v-else>
          <div v-for="(item, i) in faq" :key="i" class="space-y-2 rounded-2xl border border-mango-sky p-4">
            <label class="lbl">Question {{ i + 1 }}
              <input v-model="item.q" class="field mt-1" />
            </label>
            <label class="lbl">Answer
              <textarea v-model="item.a" rows="3" class="field mt-1" />
            </label>
            <button v-if="faq.length > 1" class="text-sm text-mango-red" @click="faq.splice(i, 1)">Remove</button>
          </div>
          <button class="btn btn-ghost" @click="faq.push({ q: '', a: '' })">Add question</button>
        </template>
      </div>

      <div>
        <CodeBlock :text="out" label="Paste into your page" filename="schema.html" mime="text/html" />
        <p class="mt-3 text-xs text-mango-ink/60">
          Test the result with Google's Rich Results Test before publishing.
        </p>
      </div>
    </div>
  </ToolShell>
</template>

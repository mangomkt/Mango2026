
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

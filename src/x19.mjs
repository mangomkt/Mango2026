
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { services } from '../data/site'
import PageHeader from '../components/PageHeader.vue'

// PHP script on the server that sends the email through Mailjet (see public/api/contact.php)
const ENDPOINT = '/api/contact.php'

const route = useRoute()
const form = reactive({
  name: '',
  email: '',
  service: services.some((s) => s.key === route.query.service) ? route.query.service : '',
  message: '',
  website: '' // honeypot: hidden from people, bots tend to fill it in
})
const status = ref('idle') // idle | sending | sent | error
const errorText = ref('')
const openedAt = Date.now()

const fallbackError = 'Something went wrong. Please try again, or email us directly.'

async function submit() {
  status.value = 'sending'
  errorText.value = ''
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...form, elapsed: Date.now() - openedAt })
    })
    let data = null
    try {
      data = await res.json()
    } catch {
      /* not JSON, e.g. the PHP script is missing (local dev) */
    }
    if (!res.ok || !data?.ok) {
      errorText.value = data?.error || fallbackError
      status.value = 'error'
      return
    }
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', service: '', message: '' })
  } catch {
    errorText.value = 'We could not reach the server. Check your connection and try again.'
    status.value = 'error'
  }
}

const field =
  'mt-1 w-full rounded-md border border-mango-navy/25 px-4 py-3 focus:border-mango-red focus:outline-none'

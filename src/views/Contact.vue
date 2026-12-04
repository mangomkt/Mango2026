<script setup>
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
</script>

<template>
  <PageHeader title="Let's talk" intro="Tell us about your project and we will get back to you with a free quote." />

  <section class="mx-auto max-w-2xl px-5 pb-24 pt-6">
    <div v-if="status === 'sent'" role="status" class="border-t-4 border-mango-red bg-mango-concrete p-8">
      <h2 class="font-display text-3xl text-mango-navy">Message sent</h2>
      <p class="mt-2 text-mango-ink/75">Thanks! We will reply to your email soon.</p>
      <button class="btn btn-ghost mt-6" @click="status = 'idle'">Send another message</button>
    </div>

    <form v-else class="space-y-5" @submit.prevent="submit">
      <label class="block">
        <span class="text-sm font-semibold text-mango-navy">Name</span>
        <input v-model="form.name" required maxlength="100" autocomplete="name" :class="field" />
      </label>
      <label class="block">
        <span class="text-sm font-semibold text-mango-navy">Email</span>
        <input v-model="form.email" type="email" required maxlength="254" autocomplete="email" :class="field" />
      </label>
      <label class="block">
        <span class="text-sm font-semibold text-mango-navy">I'm interested in</span>
        <select v-model="form.service" :class="field">
          <option value="">Not sure yet</option>
          <option v-for="s in services" :key="s.key" :value="s.key">{{ s.title }}</option>
        </select>
      </label>
      <label class="block">
        <span class="text-sm font-semibold text-mango-navy">Message</span>
        <textarea v-model="form.message" rows="5" required minlength="5" maxlength="5000" :class="field" />
      </label>

      <!-- Honeypot: positioned off-screen and skipped by keyboard and screen readers -->
      <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>Leave this empty <input v-model="form.website" tabindex="-1" autocomplete="off" /></label>
      </div>

      <button class="btn btn-primary" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="status === 'error'" role="alert" class="text-sm text-mango-red">{{ errorText }}</p>
    </form>
  </section>
</template>

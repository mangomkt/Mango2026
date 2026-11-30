<script setup>
import { reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { services } from '../data/site'
import PageHeader from '../components/PageHeader.vue'

// TODO: point this at a real form backend (Formspree, Netlify Forms, your own API...).
// While empty, the form only shows the success message and sends nothing.
const ENDPOINT = ''

const route = useRoute()
const form = reactive({
  name: '',
  email: '',
  service: services.some((s) => s.key === route.query.service) ? route.query.service : '',
  message: ''
})
const status = ref('idle') // idle | sending | sent | error

async function submit() {
  status.value = 'sending'
  try {
    if (ENDPOINT) {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Request failed')
    }
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', service: '', message: '' })
  } catch {
    status.value = 'error'
  }
}

const field =
  'mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none'
</script>

<template>
  <PageHeader title="Let's talk" intro="Tell us about your project and we will get back to you with a free quote." />

  <section class="mx-auto max-w-2xl px-5 pb-24 pt-6">
    <form class="space-y-5" @submit.prevent="submit">
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Name</span>
        <input v-model="form.name" required autocomplete="name" :class="field" />
      </label>
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Email</span>
        <input v-model="form.email" type="email" required autocomplete="email" :class="field" />
      </label>
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">I'm interested in</span>
        <select v-model="form.service" :class="field">
          <option value="">Not sure yet</option>
          <option v-for="s in services" :key="s.key" :value="s.key">{{ s.title }}</option>
        </select>
      </label>
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Message</span>
        <textarea v-model="form.message" rows="5" required :class="field" />
      </label>
      <button class="btn btn-primary" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="status === 'sent'" role="status" class="text-sm text-mango-navy">Thanks! We will be in touch soon.</p>
      <p v-if="status === 'error'" role="alert" class="text-sm text-mango-red">Something went wrong. Please try again.</p>
    </form>
  </section>
</template>

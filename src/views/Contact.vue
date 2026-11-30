<script setup>
import { reactive, ref } from 'vue'

// TODO: point this at a real form backend (Formspree, Netlify Forms, your own API...).
const ENDPOINT = ''

const form = reactive({ name: '', email: '', message: '' })
const status = ref('idle') // idle | sending | sent | error

async function submit() {
  status.value = 'sending'
  try {
    if (ENDPOINT) {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error('Request failed')
    }
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section class="mx-auto max-w-2xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Let's talk</h1>
    <p class="mt-3 text-mango-ink/70">Tell us about your project and we'll get back to you.</p>

    <form class="mt-10 space-y-5" @submit.prevent="submit">
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Name</span>
        <input v-model="form.name" required class="mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none" />
      </label>
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Email</span>
        <input v-model="form.email" type="email" required class="mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none" />
      </label>
      <label class="block">
        <span class="text-sm font-medium text-mango-navy">Message</span>
        <textarea v-model="form.message" rows="5" required class="mt-1 w-full rounded-xl border border-mango-sky px-4 py-3 focus:border-mango-red focus:outline-none" />
      </label>
      <button class="btn btn-primary" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="status === 'sent'" class="text-sm text-mango-navy">Thanks! We'll be in touch soon.</p>
      <p v-if="status === 'error'" class="text-sm text-mango-red">Something went wrong. Please try again.</p>
    </form>
  </section>
</template>

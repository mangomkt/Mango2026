<script setup>
// TODO: replace with Mango's real service list.
const services = [
  { title: 'Branding & Identity', text: 'Logos, color systems, voice and guidelines.' },
  { title: 'Web Design & Development', text: 'Vue, Tailwind and modern tooling, fast and accessible.' },
  { title: 'Progressive Web Apps', text: 'Installable, offline-capable experiences.' },
  { title: 'Digital Marketing', text: 'SEO, paid media, email and social.' },
  { title: 'Content & Creative', text: 'Photography, copy and campaign assets.' },
  { title: 'Analytics', text: 'Tracking and reporting you can act on.' }
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Services</h1>
    <p class="mt-3 max-w-xl text-mango-ink/70">Everything you need to build and grow your brand.</p>
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <article v-for="s in services" :key="s.title" class="rounded-3xl bg-mango-sky/40 p-8">
        <h2 class="font-display text-xl text-mango-navy">{{ s.title }}</h2>
        <p class="mt-2 text-mango-ink/70">{{ s.text }}</p>
      </article>
    </div>
  </section>
</template>

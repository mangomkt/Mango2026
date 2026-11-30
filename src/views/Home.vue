<script setup>
import { services } from '../data/site'
import { featuredTools as tools } from '../data/tools'
const colors = ['bg-mango-red', 'bg-mango-yellow', 'bg-mango-navy', 'bg-mango-sky']
</script>

<template>
  <section class="relative overflow-hidden bg-mango-sky/40">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
      <div>
        <p class="mb-4 inline-block rounded-full bg-mango-yellow px-4 py-1 text-xs font-semibold uppercase tracking-wider text-mango-ink">
          Mango Marketing
        </p>
        <h1 class="font-display text-5xl leading-tight text-mango-navy md:text-6xl">
          Tools and know-how to <span class="text-mango-red">grow</span> your business online.
        </h1>
        <p class="mt-6 max-w-lg text-lg text-mango-ink/75">
          Websites, SEO, ADA compliance and email marketing, plus free tools you can use today.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/tools" class="btn btn-primary">Try the free tools</RouterLink>
          <RouterLink to="/services" class="btn btn-ghost">Our services</RouterLink>
        </div>
      </div>
      <div class="flex justify-center">
        <img src="/logo.png" alt="Mango Marketing logo" class="w-56 drop-shadow-xl md:w-80" />
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-20">
    <h2 class="font-display text-3xl text-mango-navy md:text-4xl">What we do</h2>
    <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <article
        v-for="(s, i) in services"
        :key="s.key"
        class="rounded-3xl border border-mango-sky p-7 transition hover:-translate-y-1 hover:shadow-lg"
      >
        <span class="mb-5 block h-3 w-12 rounded-full" :class="colors[i % colors.length]" />
        <h3 class="font-display text-2xl text-mango-navy">{{ s.title }}</h3>
        <p class="mt-3 text-sm text-mango-ink/70">{{ s.text }}</p>
      </article>
    </div>
  </section>

  <section class="bg-mango-navy">
    <div class="mx-auto max-w-6xl px-5 py-20">
      <h2 class="font-display text-3xl text-white md:text-4xl">Free tools</h2>
      <p class="mt-3 max-w-xl text-mango-sky">No sign-up, nothing uploaded. Everything runs in your browser.</p>
      <div class="mt-10 grid gap-6 sm:grid-cols-2">
        <RouterLink
          v-for="t in tools"
          :key="t.to"
          :to="t.to"
          class="rounded-3xl bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <span class="text-xs font-semibold uppercase tracking-wider text-mango-red">{{ t.tag }}</span>
          <h3 class="mt-1 font-display text-2xl text-mango-navy">{{ t.title }}</h3>
          <p class="mt-2 text-sm text-mango-ink/70">{{ t.text }}</p>
        </RouterLink>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-3xl px-5 py-20 text-center">
    <h2 class="font-display text-3xl text-mango-navy md:text-4xl">Ready to get started?</h2>
    <p class="mt-3 text-mango-ink/70">Tell us about your project and we will send a free, no-pressure quote.</p>
    <RouterLink to="/contact" class="btn btn-primary mt-8">Contact Mango</RouterLink>
  </section>
</template>

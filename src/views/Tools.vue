<script setup>
import { tools } from '../data/site'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Free marketing tools</h1>
    <p class="mt-3 max-w-xl text-mango-ink/70">
      Practical tools for website owners and marketers. No sign-up, and nothing you enter leaves your browser.
    </p>
    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <RouterLink
        v-for="t in tools"
        :key="t.to"
        :to="t.to"
        class="rounded-3xl border border-mango-sky p-8 transition hover:-translate-y-1 hover:shadow-lg"
      >
        <span class="text-xs font-semibold uppercase tracking-wider text-mango-red">{{ t.tag }}</span>
        <h2 class="mt-1 font-display text-2xl text-mango-navy">{{ t.title }}</h2>
        <p class="mt-2 text-mango-ink/70">{{ t.text }}</p>
      </RouterLink>
    </div>
  </section>
</template>

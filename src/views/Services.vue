<script setup>
import { services } from '../data/site'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Services</h1>
    <p class="mt-3 max-w-xl text-mango-ink/70">Everything you need to build, protect and grow your online presence.</p>

    <div class="mt-12 grid gap-6 md:grid-cols-2">
      <article v-for="s in services" :id="s.key" :key="s.key" class="rounded-3xl bg-mango-sky/40 p-8">
        <h2 class="font-display text-2xl text-mango-navy">{{ s.title }}</h2>
        <p class="mt-3 text-mango-ink/75">{{ s.text }}</p>
        <ul class="mt-5 space-y-2 text-sm text-mango-ink/80">
          <li v-for="p in s.points" :key="p" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-mango-red" />{{ p }}
          </li>
        </ul>
        <RouterLink :to="{ name: 'contact', query: { service: s.key } }" class="btn btn-primary mt-6">
          Ask about {{ s.title }}
        </RouterLink>
      </article>
    </div>
  </section>
</template>

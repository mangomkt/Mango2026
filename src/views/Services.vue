<script setup>
import { services } from '../data/site'
import PageHeader from '../components/PageHeader.vue'
</script>

<template>
  <PageHeader title="Our Services" intro="Everything you need to build, protect and grow your online presence." />

  <section class="mx-auto max-w-6xl px-5 pb-24 pt-6">
    <div class="grid gap-6 md:grid-cols-2">
      <article v-for="s in services" :id="s.key" :key="s.key" class="scroll-mt-24 rounded-3xl bg-mango-sky/40 p-8">
        <h2 class="font-display text-3xl text-mango-navy">{{ s.title }}</h2>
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

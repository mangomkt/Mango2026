<script setup>
import { services } from '../data/site'
import PageHeader from '../components/PageHeader.vue'

const accents = ['border-mango-red', 'border-mango-yellow', 'border-mango-navy', 'border-mango-sky']
</script>

<template>
  <PageHeader title="Our Services" intro="Everything you need to build, protect and grow your online presence." />

  <section class="mx-auto max-w-6xl px-5 pb-24 pt-14">
    <div class="grid gap-6 md:grid-cols-2">
      <article
        v-for="(s, i) in services"
        :id="s.key"
        :key="s.key"
        v-reveal="i"
        class="svc-card scroll-mt-24 border border-mango-ink/10 border-t-4 bg-white p-8"
        :class="accents[i % 4]"
      >
        <h2 class="font-display text-2xl text-mango-ink md:text-3xl">{{ s.title }}</h2>
        <p class="mt-3 text-mango-ink/75">{{ s.text }}</p>
        <ul class="mt-5 space-y-2 text-sm text-mango-ink/80">
          <li v-for="p in s.points" :key="p" class="flex gap-3">
            <span class="mt-1.5 h-2 w-2 shrink-0 bg-mango-red" />{{ p }}
          </li>
        </ul>
        <RouterLink :to="{ name: 'contact', query: { service: s.key } }" class="btn btn-primary mt-6">
          Ask about {{ s.title }}
        </RouterLink>
      </article>
    </div>
  </section>
</template>

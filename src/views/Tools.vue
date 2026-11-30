<script setup>
import { ref, computed } from 'vue'
import { tools, toolCategories } from '../data/tools'
import PageHeader from '../components/PageHeader.vue'
import { spot } from '../utils/motion'

const q = ref('')
const fills = [
  { fill: 'var(--mango-yellow)', on: 'var(--mango-ink)' },
  { fill: 'var(--mango-red)', on: '#fff' },
  { fill: 'var(--mango-sky)', on: 'var(--mango-ink)' },
  { fill: 'var(--mango-navy)', on: '#fff' }
]

const grouped = computed(() => {
  const term = q.value.trim().toLowerCase()
  return toolCategories
    .map((c) => ({
      ...c,
      items: tools.filter(
        (t) => t.category === c.key && (!term || (t.title + ' ' + t.text).toLowerCase().includes(term))
      )
    }))
    .filter((c) => c.items.length)
})
</script>

<template>
  <PageHeader
    title="Free tools"
    intro="Practical tools for website owners and marketers. No sign-up, and nothing you enter leaves your browser."
  />

  <section class="mx-auto max-w-6xl px-5 pb-24 pt-4">
    <label class="block max-w-md">
      <span class="sr-only">Search tools</span>
      <input
        v-model="q"
        type="search"
        placeholder="Search tools…"
        class="w-full rounded-full border border-mango-sky px-5 py-3 focus:border-mango-red focus:outline-none"
      />
    </label>

    <div v-for="c in grouped" :key="c.key" class="mt-12">
      <h2 class="font-display text-3xl text-mango-navy">{{ c.title }}</h2>
      <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="(t, i) in c.items"
          :key="t.slug"
          :to="t.to"
          class="spot rounded-3xl border border-mango-sky p-6 text-mango-navy"
          :style="{ '--fill': fills[i % 4].fill, '--on': fills[i % 4].on }"
          @pointermove="spot"
        >
          <h3 class="font-display text-xl">{{ t.title }}</h3>
          <p class="mt-2 text-sm opacity-80">{{ t.text }}</p>
        </RouterLink>
      </div>
    </div>
    <p v-if="!grouped.length" class="mt-12 text-mango-ink/60">No tools match "{{ q }}". Try a shorter word.</p>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { tools, toolCategories } from '../data/tools'

const q = ref('')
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
  <section class="mx-auto max-w-6xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Free marketing tools</h1>
    <p class="mt-3 max-w-xl text-mango-ink/70">
      Practical tools for website owners and marketers. No sign-up, and nothing you enter leaves your browser.
    </p>

    <label class="mt-8 block max-w-md">
      <span class="sr-only">Search tools</span>
      <input
        v-model="q"
        type="search"
        placeholder="Search tools…"
        class="w-full rounded-full border border-mango-sky px-5 py-3 focus:border-mango-red focus:outline-none"
      />
    </label>

    <div v-for="c in grouped" :key="c.key" class="mt-12">
      <h2 class="font-display text-2xl text-mango-navy">{{ c.title }}</h2>
      <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="t in c.items"
          :key="t.slug"
          :to="t.to"
          class="rounded-3xl border border-mango-sky p-6 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 class="font-display text-xl text-mango-navy">{{ t.title }}</h3>
          <p class="mt-2 text-sm text-mango-ink/70">{{ t.text }}</p>
        </RouterLink>
      </div>
    </div>
    <p v-if="!grouped.length" class="mt-12 text-mango-ink/60">No tools match "{{ q }}".</p>
  </section>
</template>

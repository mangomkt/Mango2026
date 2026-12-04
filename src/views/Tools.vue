<script setup>
import { ref, computed } from 'vue'
import { tools, toolCategories } from '../data/tools'
import PageHeader from '../components/PageHeader.vue'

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
  <PageHeader
    title="Free tools"
    intro="Practical tools for website owners and marketers. No sign-up, and nothing you enter leaves your browser."
  />

  <section class="mx-auto max-w-6xl px-5 pb-24 pt-10">
    <label class="block max-w-md">
      <span class="sr-only">Search tools</span>
      <input v-model="q" type="search" placeholder="Search tools…" class="field" />
    </label>

    <div v-for="c in grouped" :key="c.key" class="mt-12">
      <h2 class="font-display text-2xl text-mango-ink md:text-3xl">{{ c.title }}</h2>
      <div class="mt-5 grid border-l border-t border-mango-ink/10 bg-mango-concrete sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="(t, i) in c.items"
          :key="t.slug"
          v-reveal="i % 3"
          :to="t.to"
          class="tile block border-b border-r border-mango-ink/10 p-6"
        >
          <h3 class="font-display text-lg text-mango-ink">{{ t.title }}</h3>
          <p class="mt-2 text-sm text-mango-ink/70">{{ t.text }}</p>
          <span class="mt-4 inline-block text-sm font-semibold text-mango-red">Open tool <span class="arrow inline-block" aria-hidden="true">&rarr;</span></span>
        </RouterLink>
      </div>
    </div>
    <p v-if="!grouped.length" class="mt-12 text-mango-ink/60">No tools match "{{ q }}". Try a shorter word.</p>
  </section>
</template>

<script setup>
// TODO: replace with real portfolio items (title, client, image, link).
const projects = [
  { title: 'Project One', tag: 'Web', color: 'bg-mango-red' },
  { title: 'Project Two', tag: 'Brand', color: 'bg-mango-yellow' },
  { title: 'Project Three', tag: 'PWA', color: 'bg-mango-navy' }
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-16">
    <h1 class="font-display text-4xl text-mango-navy md:text-5xl">Work</h1>
    <p class="mt-3 max-w-xl text-mango-ink/70">A selection of recent projects.</p>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      <article v-for="p in projects" :key="p.title" class="overflow-hidden rounded-3xl border border-mango-sky">
        <div class="h-48" :class="p.color" />
        <div class="p-6">
          <span class="text-xs font-semibold uppercase tracking-wider text-mango-red">{{ p.tag }}</span>
          <h2 class="mt-1 font-display text-xl text-mango-navy">{{ p.title }}</h2>
        </div>
      </article>
    </div>
  </section>
</template>

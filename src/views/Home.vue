<script setup>
// TODO: replace placeholder copy with real Mango messaging.
const highlights = [
  { title: 'Brand', text: 'Identity and strategy that make you memorable.', color: 'bg-mango-red' },
  { title: 'Web', text: 'Fast, modern sites and apps built to convert.', color: 'bg-mango-yellow' },
  { title: 'Growth', text: 'Marketing that is measured, not guessed.', color: 'bg-mango-navy' }
]
</script>

<template>
  <section class="relative overflow-hidden bg-mango-sky/40">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
      <div>
        <p class="mb-4 inline-block rounded-full bg-mango-yellow px-4 py-1 text-xs font-semibold uppercase tracking-wider text-mango-ink">
          Mango Marketing
        </p>
        <h1 class="font-display text-5xl leading-tight text-mango-navy md:text-6xl">
          Ripe ideas for brands that want to <span class="text-mango-red">grow</span>.
        </h1>
        <p class="mt-6 max-w-lg text-lg text-mango-ink/75">
          We help businesses look sharper, load faster and reach further, online and everywhere else.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/contact" class="btn btn-primary">Start a project</RouterLink>
          <RouterLink to="/work" class="btn btn-ghost">See our work</RouterLink>
        </div>
      </div>
      <div class="flex justify-center">
        <img src="/logo.png" alt="Mango logo" class="w-56 drop-shadow-xl md:w-80" />
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-20">
    <div class="grid gap-6 md:grid-cols-3">
      <article
        v-for="h in highlights"
        :key="h.title"
        class="rounded-3xl border border-mango-sky p-8 transition hover:-translate-y-1 hover:shadow-lg"
      >
        <span class="mb-5 block h-3 w-12 rounded-full" :class="h.color" />
        <h2 class="font-display text-2xl text-mango-navy">{{ h.title }}</h2>
        <p class="mt-3 text-mango-ink/70">{{ h.text }}</p>
      </article>
    </div>
  </section>
</template>

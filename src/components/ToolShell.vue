<script setup>
defineProps({ title: String, intro: String })
</script>

<template>
  <section class="mx-auto max-w-5xl px-5 py-12">
    <RouterLink to="/tools" class="text-sm font-medium text-mango-red hover:underline">&larr; All tools</RouterLink>
    <h1 class="mt-3 font-display text-4xl text-mango-navy md:text-5xl">{{ title }}</h1>
    <p class="mt-3 max-w-2xl text-mango-ink/70">{{ intro }}</p>
    <div class="mt-10"><slot /></div>
    <aside class="mt-14 rounded-3xl bg-mango-sky/40 p-8">
      <h2 class="font-display text-2xl text-mango-navy">Want us to handle it for you?</h2>
      <p class="mt-2 text-mango-ink/70">Websites, SEO, ADA compliance and email marketing, done for you.</p>
      <RouterLink to="/contact" class="btn btn-primary mt-5">Talk to Mango</RouterLink>
    </aside>
  </section>
</template>

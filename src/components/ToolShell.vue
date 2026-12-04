<script setup>
import { useEnter } from '../utils/motion'

defineProps({ title: String, intro: String })
const ready = useEnter()
</script>

<template>
  <div>
    <section class="on-dark grid-bg" :class="{ 'is-ready': ready }">
      <div class="mx-auto max-w-5xl px-5 pb-12 pt-10 md:pb-14">
        <RouterLink to="/tools" class="text-sm font-semibold text-mango-yellow hover:underline">&larr; All tools</RouterLink>
        <h1 class="font-display mt-4 text-3xl text-white md:text-5xl">
          <span class="reveal-line"><span>{{ title }}</span></span>
        </h1>
        <p class="fade-in mt-4 max-w-2xl text-mango-sky" style="--d: 220">{{ intro }}</p>
      </div>
    </section>
    <section class="mx-auto max-w-5xl px-5 py-12">
      <slot />
      <aside v-reveal class="mt-14 border-t-4 border-mango-red bg-mango-concrete p-8">
        <h2 class="font-display text-2xl text-mango-ink">Want us to handle it for you?</h2>
        <p class="mt-2 text-mango-ink/70">Websites, SEO, ADA compliance and email marketing, done for you.</p>
        <RouterLink to="/contact" class="btn btn-primary mt-5">Talk to Mango</RouterLink>
      </aside>
    </section>
  </div>
</template>

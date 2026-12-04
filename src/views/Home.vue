<script setup>
import { services } from '../data/site'
import { tools, featuredTools } from '../data/tools'
import SiteCheck from '../components/SiteCheck.vue'
import { useEnter, reducedMotion } from '../utils/motion'

const ready = useEnter()
const accents = ['border-mango-red', 'border-mango-yellow', 'border-mango-navy', 'border-mango-sky']

// Soft spotlight in the hero that follows the pointer
function glow(e) {
  if (reducedMotion()) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', e.clientX - r.left + 'px')
  e.currentTarget.style.setProperty('--my', e.clientY - r.top + 'px')
}
</script>

<template>
  <section class="hero on-dark bg-mango-ink pb-36 pt-16 md:pb-44 md:pt-24" :class="{ 'is-ready': ready }" @pointermove="glow">
    <div class="hero-grid" aria-hidden="true" />
    <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <div class="mb-6 h-1 w-14 bg-mango-red" aria-hidden="true" />
        <h1 class="font-display text-[2.6rem] text-white sm:text-6xl lg:text-[4.4rem]">
          <span class="reveal-line" style="--i: 0"><span>Websites that</span></span>
          <span class="reveal-line" style="--i: 1"><span>win business.</span></span>
        </h1>
        <p class="fade-in mt-7 max-w-lg text-lg text-mango-sky" style="--d: 450">
          Websites, SEO, ADA compliance and email marketing, plus {{ tools.length }} free tools you can use today.
        </p>
        <div class="fade-in mt-8 flex flex-wrap gap-3" style="--d: 600">
          <RouterLink to="/tools" class="btn btn-primary">Try the free tools</RouterLink>
          <RouterLink to="/services" class="btn btn-ghost">See our services</RouterLink>
        </div>
      </div>
      <div class="fade-in" style="--d: 700"><SiteCheck /></div>
    </div>
  </section>

  <!-- Services overlap the hero -->
  <section class="relative z-10 mx-auto -mt-24 max-w-6xl px-5 md:-mt-28" aria-labelledby="svc-h">
    <h2 id="svc-h" class="sr-only">Services</h2>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="(s, i) in services"
        :key="s.key"
        v-reveal="i"
        :to="`/services#${s.key}`"
        class="svc-card block border border-mango-ink/10 border-t-4 bg-white p-6 shadow-lg"
        :class="accents[i % 4]"
      >
        <h3 class="font-display text-lg text-mango-ink">{{ s.title }}</h3>
        <p class="mt-2 text-sm text-mango-ink/70">{{ s.text }}</p>
      </RouterLink>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 v-reveal class="font-display max-w-xl text-3xl text-mango-ink md:text-5xl">Free tools that do real work</h2>
      <RouterLink v-reveal to="/tools" class="btn btn-ghost">All {{ tools.length }} tools</RouterLink>
    </div>
    <div class="mt-10 grid border-l border-t border-mango-ink/10 bg-mango-concrete sm:grid-cols-2 lg:grid-cols-3">
      <RouterLink
        v-for="(t, i) in featuredTools.slice(0, 6)"
        :key="t.slug"
        v-reveal="i % 3"
        :to="t.to"
        class="tile block border-b border-r border-mango-ink/10 p-7"
      >
        <h3 class="font-display text-lg text-mango-ink">{{ t.title }}</h3>
        <p class="mt-2 text-sm text-mango-ink/70">{{ t.text }}</p>
        <span class="mt-4 inline-block text-sm font-semibold text-mango-red">Open tool <span class="arrow inline-block" aria-hidden="true">&rarr;</span></span>
      </RouterLink>
    </div>
  </section>

  <section class="on-dark grid-bg">
    <div v-reveal class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
      <div>
        <h2 class="font-display text-3xl text-white md:text-4xl">Ready for a site that works as hard as you do?</h2>
        <p class="mt-3 max-w-xl text-mango-sky">Tell us what you need and get a free quote.</p>
      </div>
      <RouterLink to="/contact" class="btn btn-primary shrink-0">Get a free quote</RouterLink>
    </div>
  </section>
</template>

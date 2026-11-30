<script setup>
import { services } from '../data/site'
import { tools, featuredTools } from '../data/tools'
import HeroM from '../components/HeroM.vue'
import { useEnter, spot } from '../utils/motion'

const ready = useEnter()

const fills = [
  { fill: 'var(--mango-red)', on: '#fff' },
  { fill: 'var(--mango-yellow)', on: 'var(--mango-ink)' },
  { fill: 'var(--mango-navy)', on: '#fff' },
  { fill: 'var(--mango-sky)', on: 'var(--mango-ink)' }
]

// The marquee repeats the list twice so the loop is seamless
const names = tools.map((t) => t.title)
const loop = [...names, ...names]
const marqueeSeconds = names.length * 9
</script>

<template>
  <section class="relative overflow-hidden bg-mango-sky/40" :class="{ 'is-ready': ready }">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-24 pt-14 md:grid-cols-[1.15fr_0.85fr] md:pb-28 md:pt-20">
      <div>
        <h1 class="font-display text-[3.5rem] leading-[0.95] tracking-tight text-mango-navy sm:text-7xl lg:text-[6.25rem]">
          <span class="reveal-line" style="--i: 0"><span>Grow your</span></span>
          <span class="reveal-line" style="--i: 1"><span>business</span></span>
          <span class="reveal-line" style="--i: 2"><span>online.</span></span>
        </h1>
        <p class="fade-in mt-8 max-w-md text-lg text-mango-ink/75" style="--delay: 800ms">
          Websites, SEO, ADA compliance and email marketing, plus {{ tools.length }} free tools you can use today.
        </p>
        <div class="fade-in mt-8 flex flex-wrap gap-3" style="--delay: 950ms">
          <RouterLink to="/tools" class="btn btn-primary">Try the free tools</RouterLink>
          <RouterLink to="/services" class="btn btn-ghost">See our services</RouterLink>
        </div>
      </div>
      <HeroM />
    </div>
    <div class="scallop absolute inset-x-0 bottom-0" style="--scallop-color: #fff" aria-hidden="true" />
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-24 pt-16">
    <h2 class="font-display text-4xl tracking-tight text-mango-navy md:text-5xl">What we do</h2>
    <p class="mt-3 max-w-lg text-mango-ink/70">
      The four things that decide whether customers find you, trust you and come back.
    </p>
    <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="(s, i) in services"
        :key="s.key"
        :to="`/services#${s.key}`"
        class="spot flex flex-col rounded-3xl border border-mango-sky p-7 text-mango-navy"
        :style="{ '--fill': fills[i % 4].fill, '--on': fills[i % 4].on }"
        @pointermove="spot"
      >
        <h3 class="font-display text-2xl">{{ s.title }}</h3>
        <p class="mt-3 text-sm opacity-80">{{ s.text }}</p>
      </RouterLink>
    </div>
  </section>

  <div class="scallop" style="--scallop-color: #2c5071" aria-hidden="true" />
  <section class="on-dark bg-mango-navy pb-24 pt-8">
    <div class="marquee font-display text-5xl text-mango-yellow md:text-7xl" aria-hidden="true">
      <div class="marquee__track" :style="{ animationDuration: marqueeSeconds + 's' }">
        <span v-for="(n, i) in loop" :key="i" class="marquee__item">{{ n }}<i class="marquee__sep" /></span>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-5">
      <h2 class="mt-16 font-display text-4xl tracking-tight text-white md:text-5xl">Free tools. No sign-up.</h2>
      <p class="mt-3 max-w-xl text-mango-sky">Everything runs in your browser, so nothing you enter is uploaded.</p>
      <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="t in featuredTools"
          :key="t.slug"
          :to="t.to"
          class="spot rounded-3xl bg-white p-7 text-mango-navy"
          style="--fill: var(--mango-yellow); --on: var(--mango-ink)"
          @pointermove="spot"
        >
          <p class="text-sm font-semibold opacity-70">{{ t.tag }}</p>
          <h3 class="mt-1 font-display text-2xl">{{ t.title }}</h3>
          <p class="mt-2 text-sm opacity-80">{{ t.text }}</p>
        </RouterLink>
      </div>
      <RouterLink to="/tools" class="btn mt-10 !bg-mango-yellow !text-mango-ink hover:!bg-mango-yellow/90">
        See all {{ tools.length }} tools
      </RouterLink>
    </div>
  </section>

  <section class="mx-auto max-w-3xl px-5 py-24 text-center">
    <h2 class="font-display text-4xl tracking-tight text-mango-navy md:text-6xl">Ready to get started?</h2>
    <p class="mt-4 text-mango-ink/70">Tell us about your project and we will send a free, no-pressure quote.</p>
    <RouterLink to="/contact" class="btn btn-primary mt-8">Contact Mango</RouterLink>
  </section>
</template>

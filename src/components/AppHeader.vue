<script setup>
import { ref } from 'vue'

const open = ref(false)
const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/tools', label: 'Free Tools' },
  { to: '/contact', label: 'Contact' }
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-mango-sky/60 bg-white/85 backdrop-blur">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
      <RouterLink to="/" class="flex items-center gap-3" @click="open = false">
        <img src="/logo.png" alt="" class="h-9 w-9" />
        <span class="font-display text-xl text-mango-navy">Mango Marketing</span>
      </RouterLink>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
        <RouterLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="text-sm font-medium text-mango-navy/80 transition hover:text-mango-red"
          active-class="!text-mango-red"
        >
          {{ l.label }}
        </RouterLink>
        <RouterLink to="/contact" class="btn btn-primary">Get a free quote</RouterLink>
      </nav>

      <button
        class="rounded-lg p-2 text-mango-navy md:hidden"
        aria-label="Toggle menu"
        :aria-expanded="open"
        @click="open = !open"
      >
        <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="!open" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <nav v-if="open" class="border-t border-mango-sky/60 bg-white px-5 pb-4 md:hidden" aria-label="Mobile">
      <RouterLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="block py-3 text-base font-medium text-mango-navy"
        active-class="!text-mango-red"
        @click="open = false"
      >
        {{ l.label }}
      </RouterLink>
    </nav>
  </header>
</template>

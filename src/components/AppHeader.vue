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
  <header class="on-dark sticky top-0 z-40 border-b border-white/10 bg-mango-ink/95 backdrop-blur">
    <div class="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5">
      <RouterLink to="/" class="flex items-center gap-3" @click="open = false">
        <img src="/logo.png" alt="" class="h-9 w-9" />
        <span class="font-display whitespace-nowrap text-lg text-white">Mango Marketing</span>
      </RouterLink>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
        <RouterLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="border-b-2 border-transparent py-1 text-sm font-medium text-mango-sky transition hover:text-white"
          active-class="!border-mango-red !text-white"
          exact-active-class="!border-mango-red !text-white"
        >
          {{ l.label }}
        </RouterLink>
        <RouterLink to="/contact" class="btn btn-primary">Get a quote</RouterLink>
      </nav>

      <button
        class="p-2 text-white md:hidden"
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

    <nav v-if="open" class="border-t border-white/10 bg-mango-ink px-5 pb-4 md:hidden" aria-label="Mobile">
      <RouterLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="block py-3 text-base font-medium text-mango-sky"
        active-class="!text-white"
        @click="open = false"
      >
        {{ l.label }}
      </RouterLink>
      <RouterLink to="/contact" class="btn btn-primary mt-2 w-full" @click="open = false">Get a quote</RouterLink>
    </nav>
  </header>
</template>

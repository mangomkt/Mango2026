<script setup>
import { useEnter } from '../utils/motion'

defineProps({ title: String, intro: String })
const ready = useEnter()
</script>

<template>
  <section class="on-dark grid-bg" :class="{ 'is-ready': ready }">
    <div class="mx-auto max-w-6xl px-5 pb-16 pt-14 md:pb-20 md:pt-20">
      <div class="mb-6 h-1 w-14 bg-mango-red" aria-hidden="true" />
      <h1 class="font-display text-4xl text-white md:text-6xl">
        <span class="reveal-line"><span>{{ title }}</span></span>
      </h1>
      <p v-if="intro" class="fade-in mt-5 max-w-2xl text-lg text-mango-sky" style="--d: 250">{{ intro }}</p>
    </div>
  </section>
</template>

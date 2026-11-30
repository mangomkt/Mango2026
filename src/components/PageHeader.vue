<script setup>
import { useEnter } from '../utils/motion'

defineProps({ title: String, intro: String })
const ready = useEnter()
</script>

<template>
  <header class="page-header" :class="{ 'is-ready': ready }">
    <span class="orb hidden md:block" style="right: -50px; top: -70px; width: 230px; height: 230px; background: var(--mango-yellow)" aria-hidden="true" />
    <span class="orb hidden md:block" style="right: 120px; top: 30px; width: 120px; height: 120px; background: var(--mango-red)" aria-hidden="true" />
    <span class="orb hidden md:block" style="right: 60px; top: 150px; width: 56px; height: 56px; background: var(--mango-navy)" aria-hidden="true" />

    <div class="relative mx-auto max-w-6xl px-5 pb-16 pt-14 md:pb-20 md:pt-20">
      <h1 class="font-display text-5xl leading-none tracking-tight text-mango-navy md:text-7xl">
        <span class="reveal-line"><span>{{ title }}</span></span>
      </h1>
      <p v-if="intro" class="fade-in mt-5 max-w-xl text-lg text-mango-ink/70" style="--delay: 450ms">{{ intro }}</p>
    </div>
    <div class="scallop absolute inset-x-0 bottom-0" style="--scallop-color: #fff" aria-hidden="true" />
  </header>
</template>

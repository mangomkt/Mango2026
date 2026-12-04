<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { reducedMotion } from '../utils/motion'

const props = defineProps({
  to: { type: Number, required: true },
  decimals: { type: Number, default: 0 },
  duration: { type: Number, default: 800 }
})

const shown = ref(reducedMotion() ? props.to : 0)
let raf

onMounted(() => {
  if (reducedMotion()) return
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min(1, (now - start) / props.duration)
    shown.value = props.to * (1 - Math.pow(1 - t, 3))
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <span>{{ shown.toFixed(decimals) }}</span>
</template>

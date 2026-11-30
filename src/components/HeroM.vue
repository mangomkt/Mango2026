<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { heroDots } from '../data/heroDots'
import { reducedMotion } from '../utils/motion'

const root = ref(null)
let raf = 0
let nx = 0
let ny = 0

function apply() {
  raf = 0
  const el = root.value
  if (!el) return
  el.style.setProperty('--px', nx.toFixed(3))
  el.style.setProperty('--py', ny.toFixed(3))
}

// The circles shift slightly toward the pointer, each at its own depth
function onMove(e) {
  const el = root.value
  if (!el) return
  const r = el.getBoundingClientRect()
  nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)))
  ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)))
  if (!raf) raf = requestAnimationFrame(apply)
}

onMounted(() => {
  if (!reducedMotion()) window.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="root" class="hero-m" aria-hidden="true">
    <div class="hero-m__mask">
      <i v-for="(d, i) in heroDots" :key="i" class="dot" :style="d" />
    </div>
  </div>
</template>

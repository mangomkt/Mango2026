<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CountUp from './CountUp.vue'
import { reducedMotion, onCurtainClear } from '../utils/motion'

// A sample report that "runs" once the page is visible. It is an illustration of
// what the free tools and audits look at, not a scan of the visitor's site.
const rows = [
  { label: 'Page load', to: 1.4, decimals: 1, suffix: 's', status: 'pass' },
  { label: 'Mobile friendly', text: 'Yes', status: 'pass' },
  { label: 'Color contrast', to: 3.1, decimals: 1, suffix: ':1', status: 'fail' },
  { label: 'Meta description', text: 'Missing', status: 'warn' },
  { label: 'Image alt text', to: 14, suffix: ' of 18', status: 'warn' }
]
const chips = {
  pass: { text: 'Pass', cls: 'bg-mango-pass/15 text-mango-pass' },
  warn: { text: 'Fix', cls: 'bg-mango-yellow/15 text-mango-yellow' },
  fail: { text: 'Fail', cls: 'bg-mango-red/20 text-[#ff8a75]' }
}

const states = ref(rows.map(() => 'idle')) // idle | run | done
const running = ref(false)
let timers = []
let stopWait = () => {}

function later(fn, ms) {
  timers.push(setTimeout(fn, ms))
}

function run() {
  timers.forEach(clearTimeout)
  timers = []
  if (reducedMotion()) {
    states.value = rows.map(() => 'done')
    running.value = false
    return
  }
  states.value = rows.map(() => 'idle')
  running.value = true
  rows.forEach((_, i) => {
    later(() => (states.value[i] = 'run'), 400 + i * 750)
    later(() => {
      states.value[i] = 'done'
      if (i === rows.length - 1) running.value = false
    }, 400 + i * 750 + 650)
  })
}

onMounted(() => {
  stopWait = onCurtainClear(run)
})
onBeforeUnmount(() => {
  stopWait()
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div class="panel-card border border-white/10 bg-mango-steel shadow-2xl" :data-running="running">
    <div class="scan" aria-hidden="true" />
    <div class="flex items-center justify-between border-b border-white/10 px-5 py-4">
      <p class="font-display text-base text-white">Site check</p>
      <p class="text-xs text-mango-sky/70">Sample report</p>
    </div>
    <ul>
      <li
        v-for="(r, i) in rows"
        :key="r.label"
        class="flex min-h-14 items-center justify-between gap-4 border-b border-white/10 px-5 py-3"
      >
        <span class="text-sm text-mango-sky">{{ r.label }}</span>
        <span class="flex items-center gap-3">
          <span v-if="states[i] === 'run'" class="spin" role="status" aria-label="Checking" />
          <template v-else-if="states[i] === 'done'">
            <span class="text-sm font-semibold text-white">
              <CountUp v-if="r.to !== undefined" :to="r.to" :decimals="r.decimals || 0" />
              <template v-else>{{ r.text }}</template>{{ r.suffix }}
            </span>
            <span class="chip-pop rounded-sm px-2 py-0.5 text-xs font-semibold" :class="chips[r.status].cls">
              {{ chips[r.status].text }}
            </span>
          </template>
          <span v-else class="text-sm text-mango-sky/40" aria-hidden="true">&ndash;</span>
        </span>
      </li>
    </ul>
    <div class="flex items-center justify-between px-5 py-4">
      <RouterLink to="/contact?service=ada" class="text-sm font-semibold text-mango-yellow hover:underline">
        Get a full audit
      </RouterLink>
      <button
        type="button"
        class="text-sm text-mango-sky hover:text-white disabled:opacity-40"
        :disabled="running"
        @click="run"
      >
        Run again
      </button>
    </div>
  </div>
</template>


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

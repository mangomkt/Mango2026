import { reactive, ref, watch, onMounted } from 'vue'

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Page curtain state: idle -> cover -> reveal -> idle
export const curtain = reactive({ state: 'idle' })

const COVER_MS = 640
const REVEAL_MS = 700
let revealTimer
let failsafe

export function coverScreen() {
  if (reducedMotion()) return Promise.resolve()
  if (curtain.state === 'cover') return Promise.resolve() // already covered (e.g. a redirect)
  clearTimeout(revealTimer)
  curtain.state = 'cover'
  clearTimeout(failsafe)
  failsafe = setTimeout(revealScreen, 6000) // never leave the page covered
  return new Promise((resolve) => setTimeout(resolve, COVER_MS))
}

export function revealScreen() {
  clearTimeout(failsafe)
  if (curtain.state !== 'cover') return
  curtain.state = 'reveal'
  revealTimer = setTimeout(() => (curtain.state = 'idle'), REVEAL_MS)
}

/** True once the page may start its entrance animation: immediately on first load, or as the curtain lifts. */
export function useEnter() {
  const ready = ref(false)
  onMounted(() => {
    if (curtain.state !== 'cover') ready.value = true
  })
  watch(
    () => curtain.state,
    (s) => {
      if (s !== 'cover') ready.value = true
    }
  )
  return ready
}

/** Runs cb now, or as soon as the page curtain is no longer covering the screen. */
export function onCurtainClear(cb) {
  if (curtain.state !== 'cover') {
    cb()
    return () => {}
  }
  const stop = watch(
    () => curtain.state,
    (s) => {
      if (s !== 'cover') {
        stop()
        cb()
      }
    }
  )
  return stop
}

/** Sets the pointer position on a card so its fill grows from there. */
export function spot(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--sx', e.clientX - r.left + 'px')
  el.style.setProperty('--sy', e.clientY - r.top + 'px')
}

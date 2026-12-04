import { onCurtainClear, reducedMotion } from './motion'

// v-reveal: fades an element up the first time it scrolls into view.
// Use v-reveal for one element, or v-reveal="index" to stagger siblings.
const seen = new WeakSet()
let io

function observer() {
  if (io) return io
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('rv-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  )
  return io
}

export const reveal = {
  mounted(el, { value }) {
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') return
    el.classList.add('rv')
    if (value) el.style.setProperty('--rv-i', Math.min(Number(value) || 0, 8))
    // wait until the page wipe has lifted so the entrance is seen
    el._stop = onCurtainClear(() => {
      if (!seen.has(el)) {
        seen.add(el)
        observer().observe(el)
      }
    })
  },
  unmounted(el) {
    el._stop?.()
    io?.unobserve(el)
  }
}

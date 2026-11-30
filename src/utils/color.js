// WCAG 2.x colour helpers

export function normalizeHex(input) {
  let h = String(input || '').trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(h)) h = h.split('').map((c) => c + c).join('')
  return /^[0-9a-f]{6}$/i.test(h) ? '#' + h.toUpperCase() : null
}

export function toRgb(hex) {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function toHex([r, g, b]) {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  )
}

export function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a, b) {
  const l1 = luminance(a)
  const l2 = luminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

function mix(hex, target, t) {
  const a = toRgb(hex)
  const b = toRgb(target)
  return toHex(a.map((v, i) => v + (b[i] - v) * t))
}

/**
 * Nudge `fg` toward black or white (whichever needs the smaller change)
 * until it reaches `target` contrast against `bg`.
 */
export function suggestForeground(fg, bg, target) {
  let best = null
  for (const end of ['#000000', '#FFFFFF']) {
    for (let t = 0; t <= 1.0001; t += 0.01) {
      const c = mix(fg, end, t)
      if (contrastRatio(c, bg) >= target) {
        if (!best || t < best.t) best = { t, color: c }
        break
      }
    }
  }
  return best ? best.color : null
}

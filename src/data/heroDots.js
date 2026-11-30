// Circles inside the hero M. x/y/s are percentages of the square; d is pointer-parallax depth (px),
// in = entrance delay, dr/drd = drift duration and delay, dx/dy = drift distance (px).
const C = {
  red: 'var(--mango-red)',
  yellow: 'var(--mango-yellow)',
  navy: 'var(--mango-navy)'
}

const dots = [
  { x: 30, y: 20, s: 36, c: C.red, d: 16, in: 0.35, dr: 9, drd: -2, dx: 10, dy: 8 },
  { x: 47, y: 14, s: 24, c: C.yellow, d: 24, in: 0.5, dr: 11, drd: -5, dx: -8, dy: 10 },
  { x: 33, y: 38, s: 18, c: C.navy, d: 30, in: 0.65, dr: 8, drd: -1, dx: 9, dy: -7 },
  { x: 24, y: 58, s: 26, c: C.yellow, d: 14, in: 0.45, dr: 12, drd: -6, dx: 8, dy: -10 },
  { x: 50, y: 72, s: 60, c: C.yellow, d: 10, in: 0.3, dr: 13, drd: -4, dx: -12, dy: 8 },
  { x: 52, y: 55, s: 26, c: C.red, d: 22, in: 0.7, dr: 10, drd: -3, dx: 10, dy: 9 },
  { x: 73, y: 60, s: 42, c: C.red, d: 12, in: 0.55, dr: 14, drd: -8, dx: -9, dy: -8 },
  { x: 62, y: 38, s: 15, c: C.navy, d: 34, in: 0.8, dr: 7, drd: -2, dx: -7, dy: 8 },
  { x: 80, y: 42, s: 34, c: C.yellow, d: 18, in: 0.6, dr: 12, drd: -7, dx: 9, dy: 9 },
  { x: 78, y: 84, s: 28, c: C.yellow, d: 16, in: 0.75, dr: 10, drd: -5, dx: -10, dy: -6 },
  { x: 70, y: 76, s: 16, c: C.navy, d: 28, in: 0.9, dr: 9, drd: -1, dx: 8, dy: -8 },
  { x: 40, y: 88, s: 20, c: C.red, d: 20, in: 0.85, dr: 11, drd: -9, dx: 7, dy: -9 },
  { x: 14, y: 26, s: 28, c: C.yellow, d: 12, in: 0.4, dr: 12, drd: -3, dx: 6, dy: 9 },
  { x: 12, y: 44, s: 18, c: C.red, d: 18, in: 0.6, dr: 10, drd: -6, dx: 6, dy: -8 }
]

export const heroDots = dots.map((d) => ({
  '--x': d.x,
  '--y': d.y,
  '--s': d.s,
  '--c': d.c,
  '--d': d.d,
  '--in': d.in + 's',
  '--dr': d.dr + 's',
  '--drd': d.drd + 's',
  '--dx': d.dx,
  '--dy': d.dy
}))

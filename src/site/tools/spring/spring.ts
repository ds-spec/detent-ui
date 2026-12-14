/* The spring maths behind the spring animation generator: a damped spring simulated step by step, the conversions
   between the two ways people describe a spring (feel: duration and bounce; physics: stiffness, damping and mass),
   and the code each framework needs. Pure functions, no React, so the page and its tests can share them. */

import { spring as detentSprings } from '@/lab/lib/motion'

export type Physics = { stiffness: number; damping: number; mass: number }
export type Feel = { duration: number; bounce: number }
export type Sample = { t: number; x: number }

const TAU = Math.PI * 2
const round = (n: number, d = 0) => {
  const f = 10 ** d
  return Math.round(n * f) / f
}

/* Feel to physics, the way Apple describes springs (SwiftUI's response and dampingFraction):
   duration is the time of one undamped swing, bounce is how far below critical damping it sits. */
export function toPhysics({ duration, bounce }: Feel, mass = 1): Physics {
  const d = Math.max(0.05, duration)
  const zeta = Math.min(1, Math.max(0.05, 1 - bounce))
  const stiffness = (TAU / d) ** 2 * mass
  const damping = (4 * Math.PI * zeta * mass) / d
  return { stiffness: round(stiffness, 1), damping: round(damping, 1), mass }
}

/** Physics back to feel. Overdamped springs read as bounce 0. */
export function toFeel({ stiffness, damping, mass }: Physics): Feel {
  const omega = Math.sqrt(stiffness / mass)
  const zeta = damping / (2 * Math.sqrt(stiffness * mass))
  return { duration: round(TAU / omega, 3), bounce: round(Math.max(0, 1 - zeta), 2) }
}

/** The damping ratio: under 1 bounces, 1 is critical, over 1 creeps. */
export const dampingRatio = ({ stiffness, damping, mass }: Physics) => damping / (2 * Math.sqrt(stiffness * mass))

/* Motion's own reading of { duration, bounce } (its findSpring), so Detent's presets that are written that way
   convert to the same stiffness and damping Motion itself uses. */
function motionSpring(durationS: number, bounce: number, mass = 1): Physics {
  const safeMin = 0.001
  const zeta = Math.min(1, Math.max(0.05, 1 - bounce))
  const duration = Math.min(10, Math.max(0.01, durationS))
  const angular = (w: number, z: number) => w * Math.sqrt(1 - z * z)
  let envelope: (w: number) => number
  let derivative: (w: number) => number
  if (zeta < 1) {
    envelope = (w) => {
      const decay = w * zeta
      return safeMin - (decay / angular(w, zeta)) * Math.exp(-decay * duration)
    }
    derivative = (w) => {
      const decay = w * zeta
      const delta = decay * duration
      const e = zeta ** 2 * w ** 2 * duration
      const g = angular(w ** 2, zeta)
      const factor = -envelope(w) + safeMin > 0 ? -1 : 1
      return (factor * (-e * Math.exp(-delta))) / g
    }
  } else {
    envelope = (w) => -safeMin + Math.exp(-w * duration) * (w * duration + 1)
    derivative = (w) => Math.exp(-w * duration) * (-w * duration * duration)
  }
  let w = 5 / duration
  for (let i = 1; i < 12; i++) w = w - envelope(w) / derivative(w)
  if (!Number.isFinite(w)) return { stiffness: 100, damping: 10, mass }
  const stiffness = w ** 2 * mass
  return { stiffness: round(stiffness, 1), damping: round(zeta * 2 * Math.sqrt(mass * stiffness), 1), mass }
}

type DetentSpring = { stiffness?: number; damping?: number; mass?: number; bounce?: number; duration?: number }
const fromDetent = (s: DetentSpring): Physics =>
  s.stiffness !== undefined ? { stiffness: s.stiffness, damping: s.damping ?? 10, mass: s.mass ?? 1 } : motionSpring(s.duration ?? 0.3, s.bounce ?? 0.25)

/* Detent's own seven springs, read from the file the components use, with the moment each is for. */
export const PRESETS: { id: keyof typeof detentSprings; use: string; spring: Physics }[] = [
  { id: 'snappy', use: 'Buttons, toggles and menus', spring: fromDetent(detentSprings.snappy) },
  { id: 'smooth', use: 'Panels and sheets', spring: fromDetent(detentSprings.smooth) },
  { id: 'soft', use: 'Gentle reveals', spring: fromDetent(detentSprings.soft) },
  { id: 'release', use: 'Letting go after a drag', spring: fromDetent(detentSprings.release) },
  { id: 'move', use: 'Reordering and layout shifts', spring: fromDetent(detentSprings.move) },
  { id: 'data', use: 'Charts and numbers morphing', spring: fromDetent(detentSprings.data) },
  { id: 'pop', use: 'A small celebration', spring: fromDetent(detentSprings.pop) },
]

/* The spring simulated from x0 to rest at 0, one millisecond at a time (semi-implicit Euler, stable at this step).
   Returns the samples and when it settles: the last moment it was more than 0.1% away or still moving. */
export function simulate({ stiffness, damping, mass }: Physics, x0 = 1, v0 = 0, maxT = 6) {
  const dt = 0.001
  const scale = Math.max(Math.abs(x0), 1e-6)
  let x = x0
  let v = v0
  let settle = 0
  const samples: Sample[] = [{ t: 0, x }]
  for (let i = 1; i * dt <= maxT; i++) {
    const a = (-stiffness * x - damping * v) / mass
    v += a * dt
    x += v * dt
    samples.push({ t: i * dt, x })
    if (Math.abs(x) / scale > 0.001 || Math.abs(v) / scale > 0.01) settle = i * dt
    else if (i * dt - settle > 0.25) break
  }
  return { samples, settle: Math.max(settle, dt) }
}

/** Progress (0 to 1, overshoot past 1) at time t, for a spring run from 0 to 1. */
export function progressAt(samples: Sample[], t: number) {
  const i = Math.min(samples.length - 1, Math.max(0, Math.round(t / 0.001)))
  return 1 - samples[i].x
}

/* The spring as a CSS linear() easing over its settle time: progress at 48 evenly spaced points. */
export function cssLinear(samples: Sample[], settle: number) {
  // A fixed count, so the code keeps the same number of lines as the spring changes and nothing below it jumps.
  const n = 47
  const points: string[] = []
  for (let i = 0; i <= n; i++) {
    const p = i === n ? 1 : progressAt(samples, (settle * i) / n)
    points.push(String(round(p, 4)))
  }
  return `linear(${points.join(', ')})`
}

export type Target = 'motion' | 'css' | 'tailwind' | 'swiftui' | 'waapi'

/** The code for each target, with the spring's own numbers. */
export function codeFor(target: Target, s: Physics, easing: string, ms: number): string {
  const k = round(s.stiffness, 1)
  const c = round(s.damping, 1)
  const m = round(s.mass, 2)
  switch (target) {
    case 'motion':
      return `<motion.div\n  animate={{ y: 0 }}\n  transition={{ type: "spring", stiffness: ${k}, damping: ${c}, mass: ${m} }}\n/>`
    case 'css':
      return `.sheet {\n  transition: transform ${ms}ms ${easing};\n}`
    case 'tailwind':
      return `/* globals.css */\n@theme {\n  --ease-spring: ${easing};\n}\n\n<div class="transition-transform duration-[${ms}ms] ease-spring" />`
    case 'swiftui':
      return `.animation(\n  .interpolatingSpring(mass: ${m}, stiffness: ${k}, damping: ${c}),\n  value: isOpen\n)`
    case 'waapi':
      return `el.animate(\n  [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],\n  { duration: ${ms}, easing: "${easing}" }\n)`
  }
}

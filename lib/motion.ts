'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Scrolls to a section, resolving pinned sections through their ScrollTrigger. */
export function scrollToSection(id: string, lenis: Lenis | null) {
  const trigger = ScrollTrigger.getById(id)
  const el = document.getElementById(id)
  const y = trigger
    ? trigger.start
    : el
      ? el.getBoundingClientRect().top + window.scrollY
      : 0

  if (lenis) {
    lenis.scrollTo(y, { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 4) })
  } else {
    window.scrollTo({ top: y })
  }
}

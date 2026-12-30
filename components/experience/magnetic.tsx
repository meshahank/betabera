'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/motion'

type MagneticProps = {
  children: ReactNode
  strength?: number
  className?: string
}

/** Pulls its child toward the pointer on fine-pointer devices. */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - (r.left + r.width / 2)) * strength)
        y((e.clientY - (r.top + r.height / 2)) * strength)
      }
      const leave = () => {
        x(0)
        y(0)
      }

      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

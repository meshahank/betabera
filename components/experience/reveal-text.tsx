'use client'

import { useRef, type ElementType } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/motion'

type RevealTextProps = {
  text: string
  as?: ElementType
  className?: string
  /** Words rendered in the accent treatment. */
  accent?: string[]
  accentClassName?: string
  /** Start the reveal on scroll (default) or as soon as `active` becomes true. */
  scroll?: boolean
  active?: boolean
  start?: string
  delay?: number
  stagger?: number
}

export function RevealText({
  text,
  as: Tag = 'p',
  className,
  accent = [],
  accentClassName = 'text-gold',
  scroll = true,
  active = true,
  start = 'top 88%',
  delay = 0,
  stagger = 0.055,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>('[data-w]', ref.current)
      if (prefersReducedMotion()) {
        gsap.set(words, { yPercent: 0, y: 0 })
        return
      }
      if (!active) return
      gsap.fromTo(
        words,
        { yPercent: 118, y: 0 },
        {
          yPercent: 0,
          y: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger,
          delay,
          scrollTrigger: scroll
            ? { trigger: ref.current, start, once: true }
            : undefined,
        },
      )
    },
    { scope: ref, dependencies: [active] },
  )

  const words = text.split(' ')

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => {
        const isAccent = accent.includes(word.replace(/[.,]/g, ''))
        return (
          <span key={`${word}-${i}`} aria-hidden="true">
            <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
              <span
                data-w
                className={`inline-block will-change-transform ${isAccent ? accentClassName : ''}`}
                style={{ transform: 'translateY(118%)' }}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </Tag>
  )
}

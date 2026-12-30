'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/motion'
import { useExperience } from './experience-provider'

const GREETINGS = [
  { text: 'hello', className: 'font-script' },
  { text: 'ഹലോ', className: 'font-malayalam' },
  { text: 'hola', className: 'font-script' },
  { text: 'ciao', className: 'font-script' },
  { text: 'beta bera', className: 'font-script' },
]

const SUN_X = 0.5
const SUN_Y = 0.56

export function Intro() {
  const { introActive, reducedMotion, revealSite, finishIntro } = useExperience()
  const root = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)

  const callbacks = useRef({ revealSite, finishIntro })
  callbacks.current = { revealSite, finishIntro }

  useGSAP(
    () => {
      const el = root.current
      if (!el || reducedMotion) return

      const words = gsap.utils.toArray<HTMLElement>('[data-greeting]', el)
      const wipes = gsap.utils.toArray<HTMLElement>('[data-wipe]', el)
      const dot = el.querySelector<HTMLElement>('[data-dot]')
      const glow = el.querySelector<HTMLElement>('[data-glow]')
      const ring = el.querySelector<HTMLElement>('[data-ring]')
      const skip = el.querySelector<HTMLElement>('[data-skip]')

      gsap.set(words, { opacity: 0 })
      gsap.set(wipes, { '--wipe': '0%' })
      gsap.set(ring, { scale: 0 })

      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })
      timeline.current = tl

      tl.fromTo(
        el,
        { '--r': '0px' },
        { '--r': '0px', duration: 0.01 },
        0,
      )
        .fromTo(glow, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 3.2, ease: 'power1.out' }, 0)
        .fromTo(dot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(3)' }, 0.2)
        .fromTo(skip, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.8)

      let t = 0.75
      words.forEach((word, i) => {
        const wipe = wipes[i]
        const isFirst = i === 0
        const isLast = i === words.length - 1
        const dur = isFirst ? 1.5 : isLast ? 1.3 : 0.6
        const hold = isFirst ? 0.45 : isLast ? 0.7 : 0.18

        tl.set(word, { opacity: 1 }, t)
        if (isFirst) tl.to(dot, { scale: 0, opacity: 0, duration: 0.3 }, t)
        tl.to(wipe, { '--wipe': '116%', duration: dur, ease: isFirst || isLast ? 'power1.inOut' : 'power2.out' }, t)

        if (!isLast) {
          tl.to(
            word,
            { opacity: 0, filter: 'blur(10px)', y: -14, duration: 0.28, ease: 'power2.in' },
            t + dur + hold,
          )
        }
        t += dur + hold + (isLast ? 0 : 0.12)
      })

      const exitAt = t
      tl.addLabel('exit', exitAt)

      const state = { r: 0 }
      const cx = () => window.innerWidth * SUN_X
      const cy = () => window.innerHeight * SUN_Y
      const maxR = () =>
        Math.hypot(
          Math.max(cx(), window.innerWidth - cx()),
          Math.max(cy(), window.innerHeight - cy()),
        ) + 160

      tl.to(words[words.length - 1], { y: -24, opacity: 0, duration: 0.6, ease: 'power2.in' }, 'exit')
        .to(skip, { opacity: 0, duration: 0.3 }, 'exit')
        .to(
          state,
          {
            r: () => maxR(),
            duration: 1.9,
            ease: 'power3.inOut',
            onUpdate: () => {
              el.style.setProperty('--r', `${state.r}px`)
              if (ring) ring.style.transform = `translate(-50%, -50%) scale(${state.r / 110})`
            },
          },
          exitAt + 0.25,
        )
        .call(() => callbacks.current.revealSite(), undefined, exitAt + 0.9)
        .call(() => callbacks.current.finishIntro(), undefined, exitAt + 2.3)

      return () => {
        timeline.current = null
      }
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  if (!introActive) return null

  return (
    <div
      ref={root}
      role="dialog"
      aria-label="Beta Bera introduction"
      className="grain bg-dusk fixed inset-0 z-[100] overflow-hidden"
      style={{
        ['--r' as string]: '0px',
        WebkitMaskImage: `radial-gradient(circle at ${SUN_X * 100}% ${SUN_Y * 100}%, transparent calc(var(--r) - 40px), #000 var(--r))`,
        maskImage: `radial-gradient(circle at ${SUN_X * 100}% ${SUN_Y * 100}%, transparent calc(var(--r) - 40px), #000 var(--r))`,
      }}
    >
      <div
        data-glow
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background: `radial-gradient(ellipse 60% 45% at ${SUN_X * 100}% ${SUN_Y * 100}%, color-mix(in oklab, var(--gold) 55%, transparent), transparent 70%)`,
        }}
      />

      <div
        data-ring
        className="pointer-events-none absolute z-10 h-[220px] w-[220px] rounded-full"
        style={{
          left: `${SUN_X * 100}%`,
          top: `${SUN_Y * 100}%`,
          transform: 'translate(-50%, -50%) scale(0)',
          background:
            'radial-gradient(circle, transparent 62%, color-mix(in oklab, var(--gold) 85%, transparent) 70%, transparent 76%)',
        }}
      />

      <div
        className="absolute left-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center px-6"
        style={{ top: `${SUN_Y * 100}%` }}
      >
        <span
          data-dot
          className="absolute size-2.5 rounded-full bg-peach opacity-0 shadow-[0_0_24px_6px_var(--gold)]"
        />
        {GREETINGS.map((g) => (
          <span
            key={g.text}
            data-greeting
            className={`absolute whitespace-nowrap text-[clamp(3rem,13vw,10rem)] leading-none text-peach opacity-0 ${g.className}`}
          >
            <span data-wipe className="script-reveal inline-block px-[0.15em] py-[0.2em]">
              {g.text}
            </span>
          </span>
        ))}
      </div>

      <button
        type="button"
        data-skip
        onClick={() => timeline.current?.timeScale(5)}
        className="absolute right-5 bottom-6 z-20 rounded-full border border-peach/40 px-4 py-2 text-xs font-medium tracking-[0.18em] text-peach/80 uppercase opacity-0 transition-colors hover:bg-peach hover:text-ink focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:right-10 md:bottom-10"
      >
        Skip intro
      </button>
    </div>
  )
}

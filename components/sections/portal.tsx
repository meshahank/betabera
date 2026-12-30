'use client'

import { useRef } from 'react'
import { gsap, lerp, prefersReducedMotion, useGSAP } from '@/lib/motion'

// Logo proportions (900 x 1110) and where the large lower block sits in it
const ASPECT = 900 / 1110
const END_FOCUS = { x: 0.42, y: 0.775 }

export function Portal() {
  const root = useRef<HTMLElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useGSAP(
    () => {
      const section = root.current
      const mask = layer.current
      const el = video.current
      if (!section || !mask || !el) return

      const reduced = prefersReducedMotion()
      const state = { p: 0, time: 0, duration: 7 }

      const readDuration = () => {
        if (Number.isFinite(el.duration)) state.duration = el.duration
      }
      el.addEventListener('loadedmetadata', readDuration)
      readDuration()

      const apply = (p: number) => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const mobile = vw < 768

        const startH = mobile ? Math.min(vh * 0.5, vw * 1.05) : Math.min(vh * 0.68, vw * 0.6)
        const endH = Math.max(vw / (ASPECT * 0.78), vh / 0.36)

        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
        const h = startH * Math.pow(endH / startH, eased)
        const w = h * ASPECT
        const fx = lerp(0.5, END_FOCUS.x, eased)
        const fy = lerp(0.5, END_FOCUS.y, eased)
        const x = vw / 2 - fx * w
        const y = vh / 2 - fy * h

        mask.style.setProperty('--mask-size', `${w}px ${h}px`)
        mask.style.setProperty('--mask-pos', `${x}px ${y}px`)
      }
      apply(0)

      const tick = () => {
        const target = state.p * (state.duration - 0.05)
        state.time += (target - state.time) * 0.16
        if (!el.seeking && el.readyState >= 2 && Math.abs(el.currentTime - state.time) > 0.012) {
          el.currentTime = state.time
        }
      }
      if (!reduced) gsap.ticker.add(tick)

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'portal',
          trigger: section,
          start: 'top top',
          end: '+=230%',
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => apply(self.progress),
          onUpdate: (self) => {
            state.p = self.progress
            apply(self.progress)
          },
        },
      })

      tl.fromTo('[data-portal-copy]', { opacity: 1, y: 0 }, { opacity: 0, y: -50, ease: 'none', duration: 0.16 }, 0)
        .fromTo('[data-portal-label]', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'none', duration: 0.12 }, 0.78)

      return () => {
        gsap.ticker.remove(tick)
        el.removeEventListener('loadedmetadata', readDuration)
      }
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="portal"
      aria-label="Inside the studio"
      className="relative h-svh w-full overflow-hidden bg-maroon"
    >
      <div
        ref={layer}
        className="absolute inset-0 [-webkit-mask-image:url('/brand/b-peach.png')] [-webkit-mask-position:var(--mask-pos,50%_50%)] [-webkit-mask-repeat:no-repeat] [-webkit-mask-size:var(--mask-size,auto_60%)] [mask-image:url('/brand/b-peach.png')] [mask-position:var(--mask-pos,50%_50%)] [mask-repeat:no-repeat] [mask-size:var(--mask-size,auto_60%)]"
      >
        <video
          ref={video}
          className="size-full object-cover"
          src="/video/ducks-zoom.mp4"
          poster="/video/ducks-poster.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="grain pointer-events-none absolute inset-0" />
      </div>

      <div
        data-portal-copy
        className="pointer-events-none absolute inset-x-0 top-[9svh] flex justify-between gap-6 px-5 text-peach md:inset-y-0 md:top-0 md:items-center md:px-10"
      >
        <p className="max-w-[15rem] text-lg leading-snug font-medium text-pretty md:max-w-[17rem] md:text-xl">
          Branding, film, 3D and social, made by one crew that shares one horizon.
        </p>
        <p className="hidden max-w-[15rem] text-right text-lg leading-snug font-medium text-pretty md:block md:max-w-[17rem] md:text-xl">
          We build from the logo to the last frame, so everything feels like it came from the same sunset.
        </p>
      </div>

      <p
        data-portal-label
        className="absolute inset-x-0 bottom-[8svh] px-5 text-center font-script text-[clamp(2.2rem,6vw,5rem)] text-ink opacity-0 md:px-10"
      >
        step inside
      </p>
    </section>
  )
}

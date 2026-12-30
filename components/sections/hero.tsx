'use client'

import { useRef } from 'react'
import { useExperience } from '@/components/experience/experience-provider'
import { RevealText } from '@/components/experience/reveal-text'
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '@/lib/motion'

export function Hero() {
  const { siteRevealed, reducedMotion } = useExperience()
  const root = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const progress = useRef({ intro: 0, scroll: 0, current: 0, duration: 10 })

  // Scroll-scrubbed sunset: the page position is the video's playhead.
  useGSAP(
    () => {
      const el = video.current
      const section = root.current
      if (!el || !section) return
      const state = progress.current

      const readDuration = () => {
        if (Number.isFinite(el.duration)) state.duration = el.duration
      }
      el.addEventListener('loadedmetadata', readDuration)
      readDuration()

      const tick = () => {
        const target = (state.intro * 0.08 + state.scroll * 0.92) * (state.duration - 0.05)
        state.current += (target - state.current) * 0.14
        if (!el.seeking && el.readyState >= 2 && Math.abs(el.currentTime - state.current) > 0.012) {
          el.currentTime = state.current
        }
      }
      if (!prefersReducedMotion()) gsap.ticker.add(tick)

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'hero',
          trigger: section,
          start: 'top top',
          end: '+=190%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            state.scroll = self.progress
          },
        },
      })

      tl.to('[data-hero-title]', { yPercent: -35, opacity: 0, ease: 'none', duration: 0.42 }, 0)
        .to('[data-hero-aside]', { opacity: 0, y: -40, ease: 'none', duration: 0.25 }, 0)
        .to(media.current, { scale: 1.12, ease: 'none', duration: 1 }, 0)
        .to('[data-hero-dusk]', { opacity: 1, ease: 'none', duration: 0.3 }, 0.7)

      const pointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      let cleanupPointer = () => {}
      if (pointer && !prefersReducedMotion()) {
        const qx = gsap.quickTo(media.current, 'x', { duration: 1.4, ease: 'power3.out' })
        const qy = gsap.quickTo(media.current, 'y', { duration: 1.4, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          qx((e.clientX / window.innerWidth - 0.5) * -22)
          qy((e.clientY / window.innerHeight - 0.5) * -14)
        }
        window.addEventListener('pointermove', move)
        cleanupPointer = () => window.removeEventListener('pointermove', move)
      }

      return () => {
        gsap.ticker.remove(tick)
        el.removeEventListener('loadedmetadata', readDuration)
        cleanupPointer()
      }
    },
    { scope: root },
  )

  // After the intro, the sun drifts a little before the user scrolls.
  useGSAP(
    () => {
      if (!siteRevealed || reducedMotion) return
      gsap.to(progress.current, { intro: 1, duration: 4, ease: 'power2.out' })
      gsap.fromTo(
        media.current,
        { scale: 1.18 },
        { scale: 1, duration: 3, ease: 'expo.out', overwrite: 'auto' },
      )
      gsap.fromTo(
        '[data-hero-aside]',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 1 },
      )
      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [siteRevealed, reducedMotion] },
  )

  return (
    <section
      ref={root}
      id="top"
      aria-label="Beta Bera"
      className="relative h-svh w-full overflow-hidden bg-maroon"
    >
      <div ref={media} className="absolute -inset-[3%] will-change-transform">
        <video
          ref={video}
          className="size-full object-cover object-[53%_50%]"
          src="/video/hero-sunset.mp4"
          poster="/video/hero-poster.jpg"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />
      </div>

      <div className="grain pointer-events-none absolute inset-0" />
      <div
        data-hero-dusk
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-maroon/0 via-maroon/70 to-maroon opacity-0"
      />

      <div className="absolute inset-0 flex flex-col justify-end px-5 pb-8 md:px-10 md:pb-12">
        <div className="flex items-end justify-between gap-8">
          <h1
            data-hero-title
            className="text-[clamp(3.6rem,15.5vw,15rem)] leading-[0.84] font-semibold tracking-[-0.05em] text-ink"
          >
            <RevealText as="span" scroll={false} active={siteRevealed} delay={0.2} stagger={0.12} text="We make" className="block" />
            <RevealText as="span" scroll={false} active={siteRevealed} delay={0.4} stagger={0.12} text="brands glow." className="block" />
          </h1>

          <div
            data-hero-aside
            className="hidden max-w-[17rem] shrink-0 pb-3 text-ink opacity-0 md:block"
          >
            <p className="text-[0.95rem] leading-snug font-medium text-pretty">
              Beta Bera is a full-service creative studio: branding, production,
              motion 3D and growth, all under one sky.
            </p>
            <p className="mt-6 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase">
              <span aria-hidden="true" className="relative block h-9 w-px overflow-hidden bg-ink/30">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[bob_1.6s_ease-in-out_infinite] bg-ink" />
              </span>
              Scroll to set the sun
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

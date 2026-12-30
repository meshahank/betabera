'use client'

import { useRef } from 'react'
import { Magnetic } from '@/components/experience/magnetic'
import { RevealText } from '@/components/experience/reveal-text'
import { useExperience } from '@/components/experience/experience-provider'
import { gsap, useGSAP } from '@/lib/motion'

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const { lenis } = useExperience()

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-sun]',
        { yPercent: 55, scale: 0.8 },
        {
          yPercent: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        },
      )
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="contact"
      className="bg-dusk grain relative flex min-h-svh flex-col justify-between overflow-hidden px-5 pt-[16svh] pb-8 md:px-10 md:pb-10"
    >
      <div
        data-sun
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30%] left-1/2 aspect-square w-[120vmax] -translate-x-1/2 rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--gold) 80%, transparent) 0%, color-mix(in oklab, var(--ember) 60%, transparent) 38%, transparent 66%)',
        }}
      />

      <div className="relative z-10">
        <p className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-peach uppercase">
          <span aria-hidden="true" className="mask-b block h-4 w-[13px] bg-peach" />
          Start something
        </p>
        <RevealText
          as="h2"
          text="Let's make something glow."
          className="max-w-[12ch] text-[clamp(3.4rem,12vw,12.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-balance text-ink"
        />
      </div>

      <div className="relative z-10 mt-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <Magnetic strength={0.3} className="self-start">
          <a
            href="mailto:hello@betabera.studio"
            className="b-corners inline-flex min-h-16 items-center bg-ink px-8 py-5 text-xl font-semibold text-peach transition-colors [--b-radius:2rem] hover:bg-peach hover:text-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-gold focus-visible:outline-none md:px-10 md:text-2xl"
          >
            hello@betabera.studio
          </a>
        </Magnetic>

        <div className="flex flex-col gap-6 md:items-end">
          <p className="font-script text-4xl leading-none text-peach md:text-6xl">beta bera</p>
          <div className="flex items-center gap-6 text-sm font-medium text-ink">
            <button
              type="button"
              onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2.4 }) : window.scrollTo({ top: 0 }))}
              className="underline underline-offset-4 hover:no-underline focus-visible:ring-2 focus-visible:ring-ink focus-visible:outline-none"
            >
              Back to top
            </button>
            <span>&copy; {new Date().getFullYear()} Beta Bera</span>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { RevealText } from '@/components/experience/reveal-text'
import { gsap, useGSAP } from '@/lib/motion'

const STEPS = [
  { title: 'Listen', body: 'We start with your people, your product and the feeling you want someone to walk away with.' },
  { title: 'Sketch', body: 'Fast, rough, honest. Boards, type and colour tests until one idea clearly glows brighter.' },
  { title: 'Make', body: 'Design, shoot, animate and render in one studio, so nothing gets lost between teams.' },
  { title: 'Grow', body: 'We ship it where your audience lives, measure what moved, and keep improving it.' },
]

export function Approach() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: step, start: 'top 88%', once: true },
          },
        )
        gsap.fromTo(
          step.querySelector('[data-line]'),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: step, start: 'top 88%', once: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="approach"
      className="relative bg-ink px-5 py-[16svh] md:px-10"
    >
      <p className="mb-8 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
        <span aria-hidden="true" className="mask-b block h-4 w-[13px] bg-gold" />
        How we work
      </p>

      <RevealText
        as="h2"
        text="Four steps, one warm thread."
        accent={['warm']}
        className="max-w-[14ch] text-[clamp(3rem,9vw,9rem)] leading-[0.9] font-semibold tracking-[-0.05em] text-balance text-peach"
      />

      <ol className="mt-[12svh] flex flex-col md:mt-[16svh]">
        {STEPS.map((s, i) => (
          <li key={s.title} data-step className="opacity-0">
            <div data-line className="h-px origin-left bg-peach/35" />
            <div className="grid gap-4 py-8 md:grid-cols-[6rem_1fr_24rem] md:items-baseline md:gap-10 md:py-12">
              <span className="font-mono text-xs tracking-widest text-gold tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-5xl leading-none font-semibold tracking-[-0.04em] text-peach md:text-7xl">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-pretty text-peach/80 md:text-lg">{s.body}</p>
            </div>
          </li>
        ))}
        <li aria-hidden="true" className="h-px bg-peach/35" />
      </ol>
    </section>
  )
}

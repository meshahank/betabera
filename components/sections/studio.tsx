'use client'

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/motion'

const MANIFESTO =
  'Beta Bera is a creative studio for brands that want to be seen in their best light. We design, shoot, animate and grow, one team with one warm point of view, from the first sketch to the last frame.'

const ACCENT = ['best', 'light.', 'warm']

export function Studio() {
  const root = useRef<HTMLElement>(null)
  const words = MANIFESTO.split(' ')

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '[data-manifesto]',
            start: 'top 78%',
            end: 'bottom 48%',
            scrub: true,
          },
        },
      )

      gsap.to('[data-ribbon]', {
        xPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="studio"
      className="relative overflow-hidden bg-maroon pt-[24svh] pb-[10svh]"
    >
      <div className="px-5 md:px-10">
        <p className="mb-10 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold uppercase md:mb-14">
          <span aria-hidden="true" className="mask-b block h-4 w-[13px] bg-gold" />
          The studio
        </p>

        <p
          data-manifesto
          className="max-w-[19ch] text-[clamp(2.1rem,6.4vw,6.6rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance text-peach sm:max-w-[26ch] md:max-w-[22ch]"
        >
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              data-word
              className={ACCENT.includes(w) ? 'text-gold' : undefined}
            >
              {w}{' '}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-[16svh] overflow-hidden" aria-hidden="true">
        <div data-ribbon className="flex w-[200%] will-change-transform">
          {[0, 1].map((i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src="/brand/pattern.webp"
              alt=""
              width={3200}
              height={426}
              className="h-auto w-1/2 max-w-none select-none"
              draggable={false}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
